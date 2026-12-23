import { LitElement, PropertyValues, TemplateResult, html, nothing, svg, unsafeCSS } from 'lit';
import { property, state } from 'lit/decorators.js';
import {
  ForecastBand,
  ForecastDay,
  HassEntity,
  HomeAssistant,
  LovelaceCard,
  LovelaceCardEditor,
  LovelaceGridOptions,
  SnowsureCardConfig,
  StatKey,
} from './types';
import {
  DEFAULTS,
  DEFAULT_STATS,
  EDITOR_ELEMENT_NAME,
  ELEMENT_NAME,
  MAX_FORECAST_DAYS,
  FORECAST_BANDS,
  STAT_KEYS,
} from './defaults';
import { ResortEntities, affectsCard, isAvailable, resortEntities, snowsureDevices } from './entities';
import { entityDigits, formatDate, formatNumber, formatWeekday, localToday, toNumber } from './format';
import { localize, tryLocalize } from './localize';
import { ratingText, snowQualityText, weatherIcon, weatherText } from './weather';
import { fireEvent } from './utils';
import { AVALANCHE_COLORS, avalancheIcon, customStatIcon } from './icons';
import { ATTRIBUTION, SNOWSURE_URL, upstreamCredits } from './credits';
import {
  BACK_RANGE_PATH,
  MOUNTAIN_PATH,
  PEAK_X,
  PEAK_Y,
  SHADOW_PATH,
  VALLEY_X,
  VALLEY_Y,
  elevationY,
  FreezingLevel,
  freezingLevel,
  ridgeX,
  snowPath,
} from './mountain';
import styles from './styles/card.styles.scss';
import './compare-card';

/** EAWS danger level colours (1 low ... 5 very high). */
const STAT_ICONS: Record<StatKey, string> = {
  // Fallbacks only: the depth tiles draw their own icons (icons.ts).
  depth_base: 'mdi:arrow-collapse-down',
  depth_mid: 'mdi:arrow-collapse-vertical',
  depth_summit: 'mdi:image-filter-hdr',
  snowfall_24h: 'mdi:weather-snowy',
  snowfall_7d: 'mdi:weather-snowy-heavy',
  snowfall_season: 'mdi:snowflake',
  forecast_7d: 'mdi:calendar-week',
  runs_open: 'mdi:ski',
  lifts_open: 'mdi:gondola',
  temperature_base: 'mdi:thermometer',
  temperature_summit: 'mdi:thermometer-chevron-up',
  snow_quality: 'mdi:snowflake-variant',
};

/**
 * Columns for the tile grid, so rows come out even: 6 tiles as 3 + 3 rather
 * than 4 + 2, 8 as 4 + 4 rather than 3 + 3 + 2.
 */
export function statColumns(tiles: number): number {
  if (tiles <= 4) return Math.max(tiles, 1);
  if (tiles === 5 || tiles === 6 || tiles === 9) return 3;
  return 4;
}

/** Temperature colour scale in °C, cold to warm, for the forecast lines. */
const TEMPERATURE_COLORS: [number, string][] = [
  [-20, '#7c4dff'],
  [-10, '#2979ff'],
  [-4, '#29b6f6'],
  [0, '#4dd0e1'],
  [4, '#ffd54f'],
  [10, '#ffa726'],
  [20, '#ef5350'],
];

/** The scale's colour at `celsius`, interpolated between its neighbours. */
export function temperatureColor(celsius: number): string {
  const scale = TEMPERATURE_COLORS;
  if (celsius <= scale[0][0]) return scale[0][1];
  for (let i = 1; i < scale.length; i++) {
    const [to, toColor] = scale[i];
    if (celsius > to) continue;
    const [from, fromColor] = scale[i - 1];
    const share = (celsius - from) / (to - from);
    const channel = (color: string, offset: number) => parseInt(color.slice(offset, offset + 2), 16);
    const mix = [1, 3, 5].map((offset) =>
      Math.round(channel(fromColor, offset) + (channel(toColor, offset) - channel(fromColor, offset)) * share),
    );
    return `#${mix.map((value) => value.toString(16).padStart(2, '0')).join('')}`;
  }
  return scale[scale.length - 1][1];
}

const TREND_ICONS: Record<string, string> = {
  improving: 'mdi:trending-up',
  stable: 'mdi:trending-neutral',
  declining: 'mdi:trending-down',
  worsening: 'mdi:trending-down',
};

const CM_PER_INCH = 2.54;

/** A bulletin expires and a day begins without a state change, so a card this old renders again. */
const RENDER_MAX_AGE_MS = 60_000;

/** Wider than this many times its height, a webcam picture is a panorama. */
const PANORAMA_RATIO = 2.5;

function isPanorama(img: HTMLImageElement): boolean {
  return img.naturalHeight > 0 && img.naturalWidth >= PANORAMA_RATIO * img.naturalHeight;
}

const SNOW_SCALE_MIN = 20;
const SNOW_SCALE_MAX = 50;

/** One blue, darker per step of new snow (cm): under 10, 10, 25 and 50 and more. */
function snowShade(cm: number): number {
  return cm >= 50 ? 0.9 : cm >= 25 ? 0.65 : cm >= 10 ? 0.45 : 0.25;
}

interface ScorePart {
  key: string;
  color: string;
  points: number;
  max: number;
}

/**
 * SnowSure's score components, outermost ring first (the order and hues of
 * snowsure.ai), each filled to points / max.
 */
const SCORE_PARTS: [string, string][] = [
  ['recent', 'var(--light-blue-color, #03a9f4)'],
  ['forecast', 'var(--blue-color, #2196f3)'],
  ['historic', 'var(--amber-color, #ffc107)'],
  ['seasonTotal', 'var(--purple-color, #926bc7)'],
  ['depth', 'var(--red-color, #f44336)'],
];

/** What the mountain picture shows, so tiles and the weather row leave it out while it is on. */
const MOUNTAIN_STATS: StatKey[] = ['depth_base', 'depth_mid', 'depth_summit', 'temperature_base', 'temperature_summit'];

declare global {
  interface Window {
    customCards?: {
      type: string;
      name: string;
      description: string;
      documentationURL?: string;
      preview?: boolean;
      getEntitySuggestion?: (hass: HomeAssistant, entityId: string) => { config: Record<string, unknown> } | null;
    }[];
  }
}

export class SnowsureCard extends LitElement implements LovelaceCard {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: SnowsureCardConfig;
  /** Band picked on the card itself; wins over the configured one until the config changes. */
  @state() private _band?: ForecastBand;
  /** Forecast day the mountain shows (index into the forecast); unset is now. */
  @state() private _day?: number;

  @state() private _scoreOpen = false;
  /** The trail map dialog, while it is open: which map, and whether it is zoomed. */
  @state() private _trailMap?: { index: number; zoom: boolean };
  /** The webcam dialog, while it is open: the index among the shown webcams. */
  @state() private _webcam?: number;
  /** A mouse drag through a panorama: where it started. */
  private _pan?: { x: number; left: number };
  /** The webcam whose panorama was centred: a reload of the same camera keeps the user's pan. */
  private _centred?: string;
  /** While the pointer is down on the panorama overview: how far from the frame's middle it grabbed. */
  private _stripGrab?: number;
  /** Where the user clicked to zoom (0..1 of the image), to scroll there afterwards. */
  private _zoomFocus?: { x: number; y: number };

  private _renderedAt = 0;

  static styles = unsafeCSS(styles);

  public static async getConfigElement(): Promise<LovelaceCardEditor> {
    await import('./editor');
    return document.createElement(EDITOR_ELEMENT_NAME) as LovelaceCardEditor;
  }

  /**
   * The first SnowSure resort, preferring the entities HA hands in. Never a
   * config that renders an error: without a resort the card shows a hint.
   */
  public static getStubConfig(hass?: HomeAssistant, entities?: string[]): Record<string, unknown> {
    const [device] = snowsureDevices(hass, entities);
    return device ? { device } : {};
  }

  /** Offer the card in the picker for SnowSure entities only, with the stub's config. */
  public static getEntitySuggestion(hass: HomeAssistant, entityId: string): { config: Record<string, unknown> } | null {
    const entry = hass?.entities?.[entityId];
    if (entry?.platform !== 'snowsure' || !entry.device_id) return null;
    return { config: { type: `custom:${ELEMENT_NAME}`, ...SnowsureCard.getStubConfig(hass, [entityId]) } };
  }

  /** Never throws for a missing device: the picker preview must not turn into an error card. */
  public setConfig(config: SnowsureCardConfig): void {
    if (!config || typeof config !== 'object') throw new Error('Invalid configuration');
    const days = toNumber(config.forecast_days);
    const stats = Array.isArray(config.stats)
      ? config.stats.filter((key): key is StatKey => STAT_KEYS.includes(key))
      : DEFAULT_STATS;
    this._config = {
      ...DEFAULTS,
      ...config,
      stats,
      forecast_days:
        days === null ? DEFAULTS.forecast_days : Math.min(Math.max(Math.round(days), 1), MAX_FORECAST_DAYS),
      forecast_band: FORECAST_BANDS.includes(config.forecast_band as ForecastBand) ? config.forecast_band : undefined,
    };
    this._band = undefined;
    this._day = undefined;
  }

  /** Masonry needs a number; a rough count of the sections that are switched on. */
  public getCardSize(): number {
    if (!this._config) return 3;
    const c = this._config;
    if (c.compact) return 5;
    return (
      2 +
      (c.show_weather ? 1 : 0) +
      (c.show_stats ? Math.ceil((c.stats?.length ?? 0) / 3) : 0) +
      (c.show_forecast ? 2 : 0) +
      (c.show_avalanche ? 1 : 0) +
      (c.show_webcams ? 2 : 0)
    );
  }

  /** Sections: HA measures the rendered height (`rows: 'auto'`) instead of a guess that drifts. */
  public getGridOptions(): LovelaceGridOptions {
    return { columns: 'full', min_columns: 6, rows: 'auto', min_rows: 2 };
  }

  private _moreInfo(entity: HassEntity | undefined): void {
    if (entity) fireEvent(this, 'hass-more-info', { entityId: entity.entity_id });
  }

  /** A numeric state with its unit, formatted for the user's locale, or "–". */
  private _value(entity: HassEntity | undefined): string {
    if (!this.hass || !isAvailable(entity)) return '–';
    const number = toNumber(entity.state);
    if (number === null) return entity.state;
    const digits = entityDigits(this.hass, entity.entity_id, entity.state);
    const text = formatNumber(number, this.hass, { maximumFractionDigits: digits, minimumFractionDigits: digits });
    const unit = entity.attributes.unit_of_measurement;
    return unit ? `${text} ${unit}` : text;
  }

  /** "open / total" for lifts and runs. */
  private _openOfTotal(entity: HassEntity | undefined): string {
    const hass = this.hass!;
    const total = toNumber(entity?.attributes.total);
    const open = isAvailable(entity) ? toNumber(entity.state) : null;
    return `${open === null ? '–' : formatNumber(open, hass)}${total === null ? '' : ` / ${formatNumber(total, hass)}`}`;
  }

  protected shouldUpdate(changed: PropertyValues): boolean {
    return affectsCard(changed, this.hass) || Date.now() - this._renderedAt >= RENDER_MAX_AGE_MS;
  }

  protected render(): TemplateResult | typeof nothing {
    this._renderedAt = Date.now();
    if (!this._config || !this.hass) return nothing;

    const resort = resortEntities(this.hass, this._config.device);
    const device = this._config.device ? this.hass.devices?.[this._config.device] : undefined;
    const name = this._config.title || device?.name_by_user || device?.name || 'SnowSure';

    if (!this._config.device || Object.keys(resort.byKey).length === 0) {
      const key = this._config.device ? 'card.resort_not_found' : 'card.select_resort';
      return html`<ha-card .header=${this._config.title}>
        <div class="card-content hint">${localize(this.hass, key)}</div>
      </ha-card>`;
    }

    const c = this._config;
    // Compact: the header and the mountain only (the tiles stand in when a
    // resort lacks the heights for the mountain), plus the required credit.
    const mountain = c.show_mountain || c.compact ? this._renderMountain(resort) : nothing;
    if (c.compact) {
      return html`
        <ha-card class="compact">
          ${this._renderHeader(name, resort)}
          <div class="card-content">
            ${mountain === nothing ? this._renderStats(resort) : mountain}
            ${this._renderFooter(device?.configuration_url, resort)}
          </div>
          ${this._trailMap ? this._renderTrailMap(name, resort, this._trailMap) : nothing}
        </ha-card>
      `;
    }
    return html`
      <ha-card>
        ${this._renderHeader(name, resort)}
        <div class="card-content">
          ${c.show_weather ? this._renderWeather(resort, mountain !== nothing) : nothing} ${mountain}
          ${c.show_stats ? this._renderStats(resort, mountain !== nothing) : nothing}
          ${
            c.show_forecast
              ? html`<div class="block forecast-block">${this._renderForecast(resort, mountain !== nothing)}</div>`
              : nothing
          }
          ${c.show_avalanche && mountain === nothing ? this._renderAvalanche(resort) : nothing}
          ${c.show_webcams ? html`<div class="block webcams-block">${this._renderWebcams(resort)}</div>` : nothing}
          ${this._renderFooter(device?.configuration_url, resort)}
        </div>
        ${this._trailMap ? this._renderTrailMap(name, resort, this._trailMap) : nothing}
        ${this._webcam !== undefined ? this._renderWebcamDialog(resort, this._webcam) : nothing}
      </ha-card>
    `;
  }

  protected updated(): void {
    for (const open of this.shadowRoot?.querySelectorAll<HTMLDialogElement>('dialog') ?? []) {
      if (open.open) continue;
      // A modal in the top layer escapes the dashboard's stacking and overflow.
      if (typeof open.showModal === 'function') open.showModal();
      else open.setAttribute('open', '');
    }
    const dialog = this.shadowRoot?.querySelector<HTMLDialogElement>('dialog.trail-map');
    if (!dialog) return;
    const focus = this._zoomFocus;
    const view = dialog.querySelector<HTMLElement>('.map-view.zoomed');
    if (focus && view) {
      this._zoomFocus = undefined;
      const img = view.querySelector('img');
      const centre = () =>
        view.scrollTo(
          focus.x * view.scrollWidth - view.clientWidth / 2,
          focus.y * view.scrollHeight - view.clientHeight / 2,
        );
      if (img && !img.complete) img.addEventListener('load', centre, { once: true });
      else centre();
    }
  }

  /** Plain clicks open the dialog; ctrl/cmd/middle clicks keep the browser's new tab. */
  private _openTrailMap(ev: MouseEvent): void {
    if (ev.button !== 0 || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
    ev.preventDefault();
    this._trailMap = { index: 0, zoom: false };
  }

  private _closeTrailMap(): void {
    const dialog = this.shadowRoot?.querySelector<HTMLDialogElement>('dialog.trail-map');
    if (dialog?.open && typeof dialog.close === 'function') dialog.close();
    this._trailMap = undefined;
  }

  private _toggleZoom(ev: MouseEvent): void {
    if (!this._trailMap) return;
    const img = ev.currentTarget instanceof HTMLElement ? ev.currentTarget.querySelector('img') : null;
    if (!this._trailMap.zoom && img) {
      const box = img.getBoundingClientRect();
      if (box.width > 0 && box.height > 0) {
        this._zoomFocus = {
          x: Math.min(1, Math.max(0, (ev.clientX - box.left) / box.width)),
          y: Math.min(1, Math.max(0, (ev.clientY - box.top) / box.height)),
        };
      }
    }
    this._trailMap = { ...this._trailMap, zoom: !this._trailMap.zoom };
  }

  /** Trail map image entities that can be shown, in SnowSure's order. */
  private _trailMaps(resort: ResortEntities): HassEntity[] {
    return resort.trailMaps.filter((map) => isAvailable(map) && map.attributes.entity_picture);
  }

  /** The PDF to open in a new tab: the shown map's, else the resort's main map. */
  private _trailMapPdf(resort: ResortEntities, map?: HassEntity): string | undefined {
    const urls = [map?.attributes.pdf_url, resort.byKey.open?.attributes.trail_map];
    return urls.find((url): url is string => typeof url === 'string' && url.startsWith('https://'));
  }

  private _renderTrailMap(
    name: string,
    resort: ResortEntities,
    view: { index: number; zoom: boolean },
  ): TemplateResult {
    const hass = this.hass!;
    const maps = this._trailMaps(resort);
    const map = maps[Math.min(view.index, maps.length - 1)];
    const pdf = this._trailMapPdf(resort, map);
    const newTab = pdf ?? (map?.attributes.entity_picture as string | undefined);
    const title = `${localize(hass, 'card.trail_map')} · ${name}`;
    const label = (entry: HassEntity) => String(entry.attributes.label ?? entry.attributes.friendly_name ?? '');
    return html`
      <dialog
        class="trail-map"
        aria-label=${title}
        @close=${this._closeTrailMap}
        @click=${(ev: MouseEvent) => {
          // A click on the backdrop lands on the dialog itself.
          if (ev.target === ev.currentTarget) this._closeTrailMap();
        }}
      >
        <div class="dialog-header">
          <span class="dialog-title">${title}</span>
          ${
            newTab
              ? html`<a
                  class="icon-button"
                  href=${newTab}
                  target="_blank"
                  rel="noopener noreferrer"
                  title=${localize(hass, 'card.open_in_new_tab')}
                  ><ha-icon icon="mdi:open-in-new"></ha-icon
                ></a>`
              : nothing
          }
          <button class="icon-button close" title=${localize(hass, 'card.close')} @click=${this._closeTrailMap}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </div>
        ${
          maps.length > 1
            ? html`<div class="map-tabs" role="tablist">
                ${maps.map(
                  (entry, index) =>
                    html`<button
                      role="tab"
                      class="map-tab ${entry === map ? 'active' : ''}"
                      aria-selected=${entry === map ? 'true' : 'false'}
                      @click=${() => (this._trailMap = { index, zoom: false })}
                    >
                      ${label(entry)}
                    </button>`,
                )}
              </div>`
            : nothing
        }
        ${
          map
            ? html`<div
                class="map-view ${view.zoom ? 'zoomed' : ''}"
                title=${localize(hass, view.zoom ? 'card.zoom_out' : 'card.zoom_in')}
                @click=${this._toggleZoom}
              >
                <img src=${map.attributes.entity_picture as string} alt=${label(map)} />
              </div>`
            : pdf
              ? html`<iframe src=${pdf} title=${title} referrerpolicy="no-referrer"></iframe>`
              : nothing
        }
      </dialog>
    `;
  }

  /**
   * SnowSure's score components with points and maximum, outermost ring
   * first. Empty without the breakdown maxima (a closed resort has none).
   */
  private _scoreParts(attributes: Record<string, unknown>): ScorePart[] {
    const points = attributes.breakdown as Record<string, number> | null | undefined;
    const maxima = attributes.breakdown_max as Record<string, number> | null | undefined;
    return SCORE_PARTS.filter(([key]) => typeof points?.[key] === 'number' && (maxima?.[key] ?? 0) > 0).map(
      ([key, color]) => ({ key, color, points: points![key], max: maxima![key] }),
    );
  }

  /** The score arc plus one ring per component, like snowsure.ai; the styles show it on a wide card only. */
  private _renderScoreRings(value: number, parts: ScorePart[]): TemplateResult {
    const ring = (radius: number, width: number, color: string, share: number) => svg`
      <circle class="track" cx="50" cy="50" r=${radius} stroke=${color} stroke-width=${width}></circle>
      <circle class="arc" cx="50" cy="50" r=${radius} stroke=${color} stroke-width=${width}
        pathLength="100" stroke-dasharray="${Math.round(Math.min(Math.max(share, 0), 1) * 1000) / 10} 100"></circle>`;
    return html`<svg class="score-rings" viewBox="0 0 100 100" aria-hidden="true">
      ${ring(47.5, 4.5, 'var(--score-color)', value / 100)}
      ${parts.map((part, index) => ring(42 - index * 3.6, 2.6, part.color, part.points / part.max))}
    </svg>`;
  }

  /** What makes up the score, opened by a click on the badge (snowsure.ai does the same). */
  private _renderScoreDetails(score: HassEntity, parts: ScorePart[]): TemplateResult {
    const hass = this.hass!;
    const number = (n: number) => formatNumber(n, hass, { maximumFractionDigits: 1 });
    return html`<div class="score-details" role="dialog" aria-label=${localize(hass, 'card.score_details')}>
      <div class="title">${localize(hass, 'card.score_details')}</div>
      <ul>
        ${parts.map(
          (part) =>
            html`<li>
              <span class="dot" style="background: ${part.color}"></span>
              <span class="label">${localize(hass, `card.score_part.${part.key}`)}</span>
              <span class="points">${number(part.points)} / ${number(part.max)}</span>
            </li>`,
        )}
      </ul>
      <button
        class="history"
        @click=${() => {
          this._setScoreOpen(false);
          this._moreInfo(score);
        }}
      >
        ${localize(hass, 'card.history')}
      </button>
    </div>`;
  }

  private _onOutsideScore = (ev: Event): void => {
    const inside = this.renderRoot.querySelectorAll('.score, .score-details');
    if (!ev.composedPath().some((el) => [...inside].includes(el as Element))) this._setScoreOpen(false);
  };

  private _onScoreKey = (ev: KeyboardEvent): void => {
    if (ev.key === 'Escape') this._setScoreOpen(false);
  };

  private _setScoreOpen(open: boolean): void {
    this._scoreOpen = open;
    const method = open ? 'addEventListener' : 'removeEventListener';
    window[method]('click', this._onOutsideScore as EventListener, true);
    window[method]('keydown', this._onScoreKey as EventListener);
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    this._setScoreOpen(false);
    // Leaving the view drops a dialog from the top layer but keeps it open: back would show it inline.
    this._closeWebcam();
    this._closeTrailMap();
  }

  /** SnowSure's terms require the credit with a visible link wherever the data is shown. */
  private _renderHeader(name: string, resort: ResortEntities): TemplateResult {
    const hass = this.hass!;
    const { open, score, season_opening: opening, resort_image: image } = resort.byKey;
    const scoreValue = isAvailable(score) ? toNumber(score.state) : null;
    const color = (score?.attributes.rating_color as string | undefined) || 'var(--primary-color)';
    const showScore = this._config!.show_score && scoreValue !== null;
    const trend = score?.attributes.trend as string | undefined;
    const parts = showScore ? this._scoreParts(score!.attributes) : [];
    const picture = image?.attributes.entity_picture as string | undefined;
    const background = this._config!.show_image && isAvailable(image) && picture ? picture : undefined;

    // A closed resort says when it opens, if that is still ahead.
    const isClosed = isAvailable(open) && open.state === 'off';
    const opensOn = isClosed && isAvailable(opening) && opening.state > localToday();

    return html`
      <div class="header ${background ? 'with-image' : ''}" style=${background ? `--hero: url("${background}")` : ''}>
        <div class="title">
          <div class="name">${name}</div>
          <div class="badges">
            ${
              isAvailable(open)
                ? html`<button
                    class="chip ${open.state === 'on' ? 'open' : 'closed'}"
                    @click=${() => this._moreInfo(open)}
                  >
                    ${localize(hass, open.state === 'on' ? 'card.open' : 'card.closed')}
                  </button>`
                : nothing
            }
            ${this._renderBluebirdChip(resort)}
            ${
              opensOn
                ? html`<span class="season"
                    >${localize(hass, 'card.season_opens', { date: formatDate(opening.state, hass) })}</span
                  >`
                : nothing
            }
          </div>
          ${
            showScore && score?.attributes.tagline
              ? html`<div class="tagline">${score.attributes.tagline as string}</div>`
              : nothing
          }
        </div>
        ${
          showScore
            ? html`<button
                class="score ${parts.length ? 'with-rings' : ''}"
                style="--score-color: ${color}"
                title=${localize(hass, 'card.score')}
                aria-expanded=${parts.length ? String(this._scoreOpen) : nothing}
                @click=${() => (parts.length ? this._setScoreOpen(!this._scoreOpen) : this._moreInfo(score))}
              >
                ${parts.length ? this._renderScoreRings(scoreValue!, parts) : nothing}
                <span class="score-value">${formatNumber(scoreValue!, hass, { maximumFractionDigits: 0 })}</span>
                <span class="score-rating"
                  >${ratingText(this.hass, score?.attributes.rating as string | undefined)}</span
                >
                ${
                  trend && TREND_ICONS[trend]
                    ? html`<ha-icon
                        class="trend ${trend}"
                        .icon=${TREND_ICONS[trend]}
                        title=${localize(hass, `card.trend.${trend}`)}
                      ></ha-icon>`
                    : nothing
                }
              </button>`
            : nothing
        }
      </div>
      ${this._scoreOpen && parts.length ? this._renderScoreDetails(score!, parts) : nothing}
    `;
  }

  private _renderWeather(resort: ResortEntities, onMountain = false): TemplateResult | typeof nothing {
    const hass = this.hass!;
    const { weather, temperature_base: valley, temperature_summit: summit } = resort.byKey;
    if (!isAvailable(weather) && !isAvailable(valley) && !isAvailable(summit)) return nothing;
    const temp = (entity: HassEntity | undefined) => {
      if (!isAvailable(entity)) return '–';
      const number = toNumber(entity.state);
      return number === null ? '–' : `${formatNumber(number, hass, { maximumFractionDigits: 0 })}°`;
    };
    return html`
      <button class="weather" @click=${() => this._moreInfo(weather ?? summit)}>
        <ha-icon .icon=${weatherIcon(isAvailable(weather) ? weather.state : undefined)}></ha-icon>
        <span class="weather-text">${isAvailable(weather) ? weatherText(hass, weather.state) : ''}</span>
        <span class="weather-temps"> ${onMountain ? nothing : this._weatherTemps(valley, summit, temp)} </span>
      </button>
    `;
  }

  private _weatherTemps(
    valley: HassEntity | undefined,
    summit: HassEntity | undefined,
    temp: (entity: HassEntity | undefined) => string,
  ): TemplateResult {
    const hass = this.hass!;
    return html`
      ${valley ? html`<span>${localize(hass, 'card.valley')} ${temp(valley)}</span>` : nothing}
      ${summit ? html`<span>${localize(hass, 'card.summit')} ${temp(summit)}</span>` : nothing}
    `;
  }

  private _statValue(key: StatKey, entity: HassEntity | undefined): string {
    if (key === 'lifts_open' || key === 'runs_open') return this._openOfTotal(entity);
    if (key === 'snow_quality') return isAvailable(entity) ? snowQualityText(this.hass, entity.state) : '–';
    return this._value(entity);
  }

  private _renderStats(resort: ResortEntities, onMountain = false): TemplateResult | typeof nothing {
    const hass = this.hass!;
    const tiles = (this._config!.stats ?? DEFAULT_STATS).filter(
      (key) => resort.byKey[key] && !(onMountain && MOUNTAIN_STATS.includes(key)),
    );
    if (tiles.length === 0) return nothing;
    return html`
      <div class="stats" style="--stat-columns: ${statColumns(tiles.length)}">
        ${tiles.map((key) => {
          const entity = resort.byKey[key];
          const vsAverage = key === 'depth_base' ? toNumber(entity?.attributes.vs_average_pct) : null;
          return html`
            <button class="stat" @click=${() => this._moreInfo(entity)}>
              ${customStatIcon(key) ?? html`<ha-icon .icon=${STAT_ICONS[key]}></ha-icon>`}
              <span class="stat-value">${this._statValue(key, entity)}</span>
              <span class="stat-label">${localize(hass, `card.${key}`)}</span>
              ${
                vsAverage !== null
                  ? html`<span class="stat-extra"
                      >${localize(hass, 'card.vs_average', {
                        pct: formatNumber(vsAverage, hass, { maximumFractionDigits: 0 }),
                      })}</span
                    >`
                  : nothing
              }
            </button>
          `;
        })}
      </div>
    `;
  }

  private _renderForecast(resort: ResortEntities, pickDays = false): TemplateResult | typeof nothing {
    const hass = this.hass!;
    const { forecast_7d: forecast, temperature_summit: summit, forecast_confidence: confidence } = resort.byKey;
    const daily = (forecast?.attributes.daily as ForecastDay[] | undefined) ?? [];
    if (!Array.isArray(daily) || daily.length === 0) return nothing;
    const days = daily.slice(0, this._config!.forecast_days);

    // The daily attribute is always cm / °C / m. Convert only for display, and
    // only when HA shows the matching sensors in imperial units.
    const inches = forecast?.attributes.unit_of_measurement === 'in';
    const fahrenheit = summit?.attributes.unit_of_measurement === '°F';
    const snow = (cm: number) => (inches ? cm / CM_PER_INCH : cm);
    const temp = (c: number) => (fahrenheit ? (c * 9) / 5 + 32 : c);
    const snowUnit = inches ? 'in' : 'cm';

    // Snowfall per day for the picked band. The plain `snowfall` is SnowSure's
    // own forecast point, the fallback whenever the bands are missing.
    const elevations = (forecast?.attributes.band_elevations ?? {}) as Partial<Record<ForecastBand, number>>;
    const point = (forecast?.attributes.point_band as ForecastBand | undefined) ?? 'mid';
    const bands = FORECAST_BANDS.filter(
      (band) => toNumber(elevations[band]) !== null && days.some((day) => toNumber(day[`snowfall_${band}`]) !== null),
    );
    const wanted = this._band ?? this._config!.forecast_band ?? point;
    const band = bands.includes(wanted) ? wanted : bands.includes(point) ? point : undefined;
    const amounts = days.map(
      (day) =>
        (band ? toNumber(day[`snowfall_${band}`]) : null) ??
        (band === point || !band ? toNumber(day.snowfall) : null) ??
        0,
    );
    const total = amounts.reduce((sum, amount) => sum + amount, 0);
    // The bars top out at the week's biggest day, but never below 20 cm (2 cm
    // of drizzle stays a stub) or above 50 cm (one storm does not flatten the
    // rest); the shade tells the big days apart.
    const scale = Math.min(Math.max(...amounts, SNOW_SCALE_MIN), SNOW_SCALE_MAX);
    const confidenceLabel = isAvailable(confidence) ? confidence.state : undefined;
    const bluebirdDays = this._bluebirdDays(resort);

    const daysTpl = html`${days.map((day, index) => {
      const amount = amounts[index];
      const freezing = toNumber(day.freezing_level);
      const tooltip = [
        weatherText(hass, day.conditions),
        // SnowSure's flMax: the day's highest freezing level, not the one right now.
        freezing !== null
          ? localize(hass, 'card.freezing_max', {
              elevation: `${formatNumber(freezing, hass, { maximumFractionDigits: 0 })} m`,
            })
          : '',
      ]
        .filter(Boolean)
        .join(' · ');
      // SnowSure's first forecast day is the resort's today; the viewer's
      // clock can be a day ahead (Europe looking at Colorado).
      const isToday = index === 0;
      const bluebird = bluebirdDays.get(day.date);
      const classes = `day ${isToday ? 'today' : ''} ${pickDays && this._day === index ? 'picked' : ''} ${
        bluebird ? 'bluebird' : ''
      }`;
      const title = bluebird ? `${this._bluebirdTitle(bluebird)} · ${tooltip}` : tooltip;
      const label = [
        isToday ? localize(hass, 'card.today') : formatWeekday(day.date, hass),
        amount > 0
          ? `${formatNumber(snow(amount), hass, { maximumFractionDigits: inches || snow(amount) < 1 ? 1 : 0 })} ${snowUnit}`
          : '',
        tooltip,
      ]
        .filter(Boolean)
        .join(', ');
      const content = html`
        <span class="weekday"
          >${isToday ? localize(hass, 'card.today') : formatWeekday(day.date, hass)}${
            bluebird ? html`<ha-icon class="bluebird-icon" icon="mdi:white-balance-sunny"></ha-icon>` : nothing
          }</span
        >
        <span class="bar-track">
          <span
            class="bar"
            style="height: ${Math.round(Math.min(amount / scale, 1) * 100)}%; --bar-alpha: ${snowShade(amount)}"
          ></span>
        </span>
        <span class="amount"
          >${
            amount > 0
              ? formatNumber(snow(amount), hass, { maximumFractionDigits: inches || snow(amount) < 1 ? 1 : 0 })
              : ''
          }</span
        >
      `;
      // With the mountain on, every day is a real button (Tab, Enter, Space);
      // elsewhere the whole forecast is one button that opens more-info.
      return pickDays
        ? html`<button
            type="button"
            class=${classes}
            data-index=${index}
            title=${title}
            aria-label=${label}
            aria-pressed=${this._day === index ? 'true' : 'false'}
            @click=${() => (this._day = this._day === index ? undefined : index)}
          >
            ${content}
          </button>`
        : html`<div class=${classes} data-index=${index} title=${title}>${content}</div>`;
    })}`;
    const chartTpl = this._renderTemperatureChart(days, temp);

    return html`
      <div class="section-title">
        <span>${localize(hass, 'card.forecast')}</span>
        <span class="secondary"
          >${formatNumber(snow(total), hass, { maximumFractionDigits: 1 })} ${snowUnit}<span class="total-days">
            ${localize(hass, 'card.forecast_days', { days: days.length })}</span
          ></span
        >
        ${this._renderTrend(forecast, snow, snowUnit)}
        ${
          confidenceLabel
            ? html`<button class="confidence ${confidenceLabel}" @click=${() => this._moreInfo(confidence)}>
                ${localize(hass, `card.confidence.${confidenceLabel}`)}
              </button>`
            : nothing
        }
      </div>
      ${
        pickDays
          ? html`<div
              class="forecast pick-days"
              role="group"
              style="--days: ${days.length}"
              aria-label=${localize(hass, 'card.pick_day')}
              title=${localize(hass, 'card.pick_day')}
              @click=${(ev: Event) => this._forecastClick(ev, forecast)}
            >
              ${daysTpl} ${chartTpl}
            </div>`
          : html`<button
              type="button"
              class="forecast"
              style="--days: ${days.length}"
              @click=${() => this._moreInfo(forecast)}
            >
              ${daysTpl} ${chartTpl}
            </button>`
      }
      ${bands.length > 1 ? this._renderBandSwitch(bands, band, point, elevations, inches) : nothing}
    `;
  }

  /**
   * How the 7-day total moved since yesterday's forecast run, as a small
   * arrow chip; nothing for changes under half a centimetre.
   */
  private _renderTrend(
    forecast: HassEntity | undefined,
    snow: (cm: number) => number,
    unit: string,
  ): TemplateResult | typeof nothing {
    const hass = this.hass!;
    const change = toNumber(forecast?.attributes.change_24h);
    if (change === null || Math.abs(change) < 0.5) return nothing;
    const amount = `${formatNumber(snow(Math.abs(change)), hass, { maximumFractionDigits: 1 })} ${unit}`;
    const up = change > 0;
    return html`<span
      class="forecast-trend ${up ? 'up' : 'down'}"
      title=${localize(hass, up ? 'card.trend_more' : 'card.trend_less', { value: amount })}
      ><ha-icon .icon=${up ? 'mdi:arrow-up' : 'mdi:arrow-down'}></ha-icon
      ><span class="trend-amount">${amount}</span></span
    >`;
  }

  /**
   * With the mountain on, the days are buttons of their own; a click on the
   * rest of the forecast (not on a day) still opens the sensor's more-info.
   */
  private _forecastClick(ev: Event, forecast: HassEntity | undefined): void {
    if ((ev.target as HTMLElement | null)?.closest?.('.day')) return;
    this._moreInfo(forecast);
  }

  /**
   * Valley / mid / summit, each with its height, like snowsure.ai's elevation
   * picker. It sits under the bars and is labelled as snowfall: SnowSure has
   * per-band snow but only one temperature series.
   */
  private _renderBandSwitch(
    bands: ForecastBand[],
    active: ForecastBand | undefined,
    point: ForecastBand,
    elevations: Partial<Record<ForecastBand, number>>,
    imperial: boolean,
  ): TemplateResult {
    const hass = this.hass!;
    const height = (meters: number) =>
      imperial
        ? `${formatNumber(meters * 3.28084, hass, { maximumFractionDigits: 0 })} ft`
        : `${formatNumber(meters, hass, { maximumFractionDigits: 0 })} m`;
    return html`
      <div class="band-switch" role="group" aria-label=${localize(hass, 'card.snowfall_at')}>
        <span class="band-label" title=${localize(hass, 'card.snowfall_at')}
          ><ha-icon icon="mdi:snowflake"></ha-icon
          ><span class="band-label-text">${localize(hass, 'card.snowfall_at')}</span></span
        >
        ${bands.map((band) => {
          // The temperature lines are SnowSure's forecast point only; mark its band.
          const temps =
            band === point ? localize(hass, 'card.temperatures_at', { height: height(elevations[band]!) }) : '';
          const label = [`${localize(hass, `card.band.${band}`)} ${height(elevations[band]!)}`, temps]
            .filter(Boolean)
            .join(' · ');
          return html`
            <button
              type="button"
              class="band ${band === active ? 'active' : ''}"
              title=${label}
              aria-label=${label}
              aria-pressed=${band === active ? 'true' : 'false'}
              @click=${() => (this._band = band)}
            >
              <span class="band-name">${localize(hass, `card.band.${band}`)}</span>
              <span class="band-height">${height(elevations[band]!)}</span>
              ${temps ? html`<ha-icon class="band-temp" icon="mdi:thermometer"></ha-icon>` : nothing}
            </button>
          `;
        })}
      </div>
    `;
  }

  /**
   * Max (solid) and min (dashed) temperature lines over the snowfall bars,
   * coloured by temperature (cold blue through 0° to warm orange). The SVG
   * stretches to the columns, so the lines are drawn in a 100-units-per-day box
   * with non-scaling strokes; dots and labels are HTML placed in percent.
   */
  private _renderTemperatureChart(
    days: ForecastDay[],
    temp: (celsius: number) => number,
  ): TemplateResult | typeof nothing {
    const hass = this.hass!;
    // Positions and colours work in °C; only the labels follow the user's unit.
    const series = (pick: (day: ForecastDay) => unknown) => days.map((day) => toNumber(pick(day)));
    const max = series((day) => day.temp_max);
    const min = series((day) => day.temp_min);
    const values = [...max, ...min].filter((value): value is number => value !== null);
    if (values.length === 0) return nothing;

    const high = Math.max(...values);
    const low = Math.min(...values);
    // Room above the warmest and below the coldest point for their labels.
    const y = (value: number) => (high === low ? 50 : 22 + ((high - value) / (high - low)) * 56);
    const x = (index: number) => ((index + 0.5) / days.length) * 100;

    const line = (points: (number | null)[]) => {
      const known = points
        .map((value, index) => (value === null ? null : { x: (index + 0.5) * 100, y: y(value) }))
        .filter((point): point is { x: number; y: number } => point !== null);
      if (known.length < 2) return '';
      // Monotone cubic (Fritsch–Carlson) through the points: smooth, but it never
      // swings beyond its neighbours, so the curve shows no temperature the
      // forecast does not have.
      const slopes = known.slice(1).map((p, i) => (p.y - known[i].y) / (p.x - known[i].x));
      const tangents = known.map((_, i) => {
        if (i === 0) return slopes[0];
        if (i === known.length - 1) return slopes[i - 1];
        const [a, b] = [slopes[i - 1], slopes[i]];
        return a * b <= 0 ? 0 : (2 * a * b) / (a + b);
      });
      let d = `M${known[0].x} ${known[0].y}`;
      for (let i = 0; i < known.length - 1; i++) {
        const [p1, p2] = [known[i], known[i + 1]];
        const third = (p2.x - p1.x) / 3;
        d += ` C${p1.x + third} ${p1.y + tangents[i] * third} ${p2.x - third} ${p2.y - tangents[i + 1] * third} ${p2.x} ${p2.y}`;
      }
      return d;
    };

    // The gradient runs top (warm) to bottom (cold) in the SVG's own units, so
    // every point of a line gets the colour of its temperature.
    const stops = [high, ...TEMPERATURE_COLORS.map(([celsius]) => celsius).filter((c) => c < high && c > low), low]
      .map((celsius) => ({ offset: high === low ? 0.5 : y(celsius) / 100, color: temperatureColor(celsius) }))
      .sort((a, b) => a.offset - b.offset);

    const label = (celsius: number) => {
      const value = temp(celsius);
      // -0.3 would round to "-0".
      return `${formatNumber(Math.abs(value) < 0.5 ? 0 : value, hass, { maximumFractionDigits: 0 })}°`;
    };
    const marks = (points: (number | null)[], kind: 'max' | 'min') =>
      points.map((value, index) => {
        if (value === null) return nothing;
        const place = `left: ${x(index)}%; top: ${y(value)}%; --temp-color: ${temperatureColor(value)}`;
        return html`<span class="temp-dot ${kind}" style=${place}></span
          ><span class="temp-label ${kind}" style=${place}>${label(value)}</span>`;
      });

    return html`
      <div class="temp-chart" aria-hidden="true">
        <svg viewBox="0 0 ${days.length * 100} 100" preserveAspectRatio="none">
          ${svg`<defs>
              <linearGradient id="temp-gradient" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="0" y2="100">
                ${stops.map((stop) => svg`<stop offset=${stop.offset} stop-color=${stop.color} />`)}
              </linearGradient>
            </defs>
            <path class="temp-line max" stroke="url(#temp-gradient)" d=${line(max)} />
            <path class="temp-line min" stroke="url(#temp-gradient)" d=${line(min)} />`}
        </svg>
        ${marks(max, 'max')} ${marks(min, 'min')}
      </div>
    `;
  }

  /**
   * Kaiserwetter (bluebird) days from the integration's sensor, by date:
   * clear and dry after new snow, within the coming week.
   */
  private _bluebirdDays(resort: ResortEntities): Map<string, { fresh_snow?: number | null }> {
    const sensor = resort.byKey.bluebird;
    const days = (isAvailable(sensor) ? sensor.attributes.days : undefined) as
      { date: string; fresh_snow?: number | null }[] | undefined;
    return new Map((Array.isArray(days) ? days : []).map((day) => [day.date, day]));
  }

  /** "Kaiserwetter today / tomorrow" next to the status, from the forecast's first two days. */
  private _renderBluebirdChip(resort: ResortEntities): TemplateResult | typeof nothing {
    const hass = this.hass!;
    const daily = (resort.byKey.forecast_7d?.attributes.daily as ForecastDay[] | undefined) ?? [];
    const bluebird = this._bluebirdDays(resort);
    const index = [0, 1].find((i) => daily[i] && bluebird.has(daily[i].date));
    if (index === undefined) return nothing;
    return html`<button
      class="chip bluebird"
      title=${this._bluebirdTitle(bluebird.get(daily[index].date))}
      @click=${() => this._moreInfo(resort.byKey.bluebird)}
    >
      <ha-icon icon="mdi:white-balance-sunny"></ha-icon>${localize(
        hass,
        index === 0 ? 'card.bluebird_today' : 'card.bluebird_tomorrow',
      )}
    </button>`;
  }

  private _bluebirdTitle(day: { fresh_snow?: number | null } | undefined): string {
    const hass = this.hass!;
    const fresh = toNumber(day?.fresh_snow);
    return fresh === null
      ? localize(hass, 'card.bluebird')
      : localize(hass, 'card.bluebird_after', {
          value: `${formatNumber(fresh, hass, { maximumFractionDigits: 0 })} cm`,
        });
  }

  /** The current bulletin: level, its name in the user's language and whether it ran out. */
  private _bulletin(entity: HassEntity | undefined) {
    const level = isAvailable(entity) ? toNumber(entity.state) : null;
    if (level === null) return null;
    // EAWS level names in the user's language; SnowSure's label is English.
    const label =
      tryLocalize(this.hass, `card.avalanche_levels.${level}`) ??
      localize(this.hass, 'card.avalanche_level', { level });
    const validUntil = entity!.attributes.valid_until as string | undefined;
    // The bulletin stays until the next one is published; say so once it ran out.
    const expired = Boolean(validUntil) && new Date(validUntil!).getTime() < Date.now();
    return { level, label, validUntil, expired };
  }

  private _renderAvalanche(resort: ResortEntities): TemplateResult | typeof nothing {
    const hass = this.hass!;
    const entity = resort.byKey.avalanche_level;
    if (!entity) return nothing;
    const bulletin = this._bulletin(entity);
    if (!bulletin) {
      return html`<div class="avalanche none">
        <ha-icon icon="mdi:alert-octagon-outline"></ha-icon>${localize(hass, 'card.no_bulletin')}
      </div>`;
    }
    const { level, label, validUntil, expired } = bulletin;
    const link = entity.attributes.link as string | undefined;
    return html`
      <button class="avalanche ${expired ? 'expired' : ''}" @click=${() => this._moreInfo(entity)}>
        <span class="level" style="--level-color: ${AVALANCHE_COLORS[level] ?? 'var(--disabled-color)'}"
          >${formatNumber(level, hass)}</span
        >
        <span class="avalanche-text">
          <span class="avalanche-title">${localize(hass, 'card.avalanche')}: ${label}</span>
          ${
            validUntil
              ? html`<span class="secondary ${expired ? 'expired' : ''}"
                  >${localize(hass, expired ? 'card.avalanche_expired' : 'card.avalanche_valid_until', {
                    date: formatDate(validUntil, hass),
                  })}</span
                >`
              : nothing
          }
        </span>
        ${
          link
            ? html`<a
                href=${link}
                target="_blank"
                rel="noopener noreferrer"
                @click=${(ev: Event) => ev.stopPropagation()}
                ><ha-icon icon="mdi:open-in-new"></ha-icon
              ></a>`
            : nothing
        }
      </button>
    `;
  }

  /**
   * A mountain with the valley and summit (and mid, if SnowSure has it): snow
   * depth, temperature and height at each, and the 0 °C line across it.
   * Needs both heights; without them the tiles and the weather row keep the
   * numbers.
   */
  private _renderMountain(resort: ResortEntities): TemplateResult | typeof nothing {
    const hass = this.hass!;
    const { depth_base, depth_mid, depth_summit, temperature_base, temperature_summit, forecast_7d } = resort.byKey;
    const bands = (forecast_7d?.attributes.band_elevations ?? {}) as Record<string, unknown>;
    const height = (entity: HassEntity | undefined, band: ForecastBand) =>
      toNumber(entity?.attributes.elevation) ?? toNumber(bands[band]);
    const valley = height(depth_base, 'base');
    const top = height(depth_summit, 'summit');
    if (valley === null || top === null || top <= valley) return nothing;
    const mid = height(depth_mid, 'mid');

    const celsius = (entity: HassEntity | undefined) => {
      const value = isAvailable(entity) ? toNumber(entity.state) : null;
      if (value === null) return null;
      return entity!.attributes.unit_of_measurement === '°F' ? ((value - 32) * 5) / 9 : value;
    };
    const depth = (entity: HassEntity | undefined) => (isAvailable(entity) ? toNumber(entity.state) : null);
    const metres = (value: number) => `${formatNumber(value, hass, { maximumFractionDigits: 0 })} m`;
    const y = (elevation: number) => elevationY(elevation, valley, top);

    const daily = (forecast_7d?.attributes.daily as ForecastDay[] | undefined) ?? [];
    // A picked forecast day: snowfall per height and that day's freezing level.
    const day = this._day !== undefined ? daily[this._day] : undefined;
    const dayZero = (): FreezingLevel | null => {
      const metresAt = toNumber(day?.freezing_level);
      if (metresAt === null) return null;
      if (metresAt >= top) return { kind: 'above' };
      if (metresAt <= valley) return { kind: 'below' };
      return { kind: 'forecast', elevation: Math.round(metresAt / 10) * 10 };
    };
    const zero = day
      ? dayZero()
      : freezingLevel(
          { elevation: valley, celsius: celsius(temperature_base) },
          { elevation: top, celsius: celsius(temperature_summit) },
          toNumber(daily[0]?.freezing_level),
        );
    const inches = forecast_7d?.attributes.unit_of_measurement === 'in';
    const point = (forecast_7d?.attributes.point_band as ForecastBand | undefined) ?? 'mid';
    const snowfall = (band: ForecastBand) => {
      const cm = toNumber(day?.[`snowfall_${band}`]) ?? (band === point ? toNumber(day?.snowfall) : null);
      if (cm === null) return '–';
      const value = inches ? cm / CM_PER_INCH : cm;
      return `+${formatNumber(value, hass, { maximumFractionDigits: inches || value < 1 ? 1 : 0 })} ${inches ? 'in' : 'cm'}`;
    };

    // Snow down to the lowest point that reports any.
    const snowLine =
      (depth(depth_base) ?? 0) > 0
        ? 101
        : mid !== null && (depth(depth_mid) ?? 0) > 0
          ? y(mid) + 3
          : (depth(depth_summit) ?? 0) > 0
            ? PEAK_Y + (VALLEY_Y - PEAK_Y) * 0.35
            : null;

    const tempChip = (entity: HassEntity | undefined) => {
      const value = isAvailable(entity) ? toNumber(entity.state) : null;
      if (value === null) return nothing;
      const shown = Math.abs(value) < 0.5 ? 0 : value;
      return html`<span class="mountain-temp" style="--temp-color: ${temperatureColor(celsius(entity)!)}"
        >${formatNumber(shown, hass, { maximumFractionDigits: 0 })}°</span
      >`;
    };
    const vsAverage = toNumber(depth_base?.attributes.vs_average_pct);

    return html`
      <div
        class="block mountain ${day ? 'day-view' : ''} ${day && this._bluebirdDays(resort).has(day.date) ? 'bluebird' : ''}"
      >
        <svg class="mountain-art" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <defs>
            <clipPath id="mountain-clip"><path d=${MOUNTAIN_PATH}></path></clipPath>
          </defs>
          <path class="mountain-back" d=${BACK_RANGE_PATH}></path>
          <path class="mountain-rock" d=${MOUNTAIN_PATH}></path>
          ${snowLine === null ? nothing : svg`<path class="mountain-snow" clip-path="url(#mountain-clip)" d=${snowPath(snowLine)}></path>`}
          <path class="mountain-shadow" d=${SHADOW_PATH}></path>
          <path class="mountain-edge" d=${MOUNTAIN_PATH}></path>
        </svg>
        ${
          zero?.kind === 'between' || zero?.kind === 'forecast'
            ? html`<div class="freezing-line" style="top: ${y(zero.elevation)}%"></div>`
            : nothing
        }
        ${
          zero
            ? html`<button
                class="freezing-label is-${zero.kind}"
                style=${zero.kind === 'between' || zero.kind === 'forecast' ? `top: ${y(zero.elevation)}%` : ''}
                @click=${() => this._moreInfo(temperature_summit ?? forecast_7d)}
              >
                ${
                  zero.kind === 'between' || zero.kind === 'forecast'
                    ? localize(hass, 'card.freezing_level', { elevation: metres(zero.elevation) })
                    : localize(hass, `card.freezing_${zero.kind}`)
                }
              </button>`
            : nothing
        }
        ${
          day
            ? this._renderMountainDay(
                day,
                temperature_summit?.attributes.unit_of_measurement === '°F',
                this._bluebirdDays(resort).get(day.date),
              )
            : this._config!.show_avalanche
              ? this._renderMountainAvalanche(resort.byKey.avalanche_level)
              : nothing
        }
        <span class="mountain-dot" style="left: ${PEAK_X}%; top: ${PEAK_Y}%"></span>
        <span class="mountain-dot" style="left: ${VALLEY_X}%; top: ${VALLEY_Y}%"></span>
        ${
          mid !== null && (day ? day.snowfall_mid !== undefined && day.snowfall_mid !== null : depth_mid)
            ? html`<span class="mountain-dot" style="left: ${ridgeX(y(mid))}%; top: ${y(mid)}%"></span>
                <button
                  class="mountain-label mid"
                  style="right: ${100 - ridgeX(y(mid)) + 3}%; top: ${y(mid)}%"
                  @click=${() => this._moreInfo(depth_mid)}
                >
                  <span class="mountain-place">${localize(hass, 'card.band.mid')} · ${metres(mid)}</span>
                  <span class="mountain-value">${day ? snowfall('mid') : this._value(depth_mid)}</span>
                </button>`
            : nothing
        }
        <button
          class="mountain-label summit"
          style="right: ${100 - PEAK_X + 4}%; top: ${PEAK_Y}%"
          @click=${() => this._moreInfo(depth_summit)}
        >
          <span class="mountain-place">${localize(hass, 'card.summit')} · ${metres(top)}</span>
          <span class="mountain-value"
            >${
              day
                ? snowfall('summit')
                : html`${isAvailable(depth_summit) ? this._value(depth_summit) : nothing}
                  ${tempChip(temperature_summit)}`
            }</span
          >
        </button>
        <button
          class="mountain-label valley"
          style="left: 3%; bottom: ${100 - VALLEY_Y + 5}%"
          @click=${() => this._moreInfo(depth_base)}
        >
          <span class="mountain-place">${localize(hass, 'card.valley')} · ${metres(valley)}</span>
          <span class="mountain-value"
            >${
              day
                ? snowfall('base')
                : html`${isAvailable(depth_base) ? this._value(depth_base) : nothing} ${tempChip(temperature_base)}`
            }</span
          >
          ${
            vsAverage !== null && !day
              ? html`<span class="mountain-extra"
                  >${localize(hass, 'card.vs_average', {
                    pct: formatNumber(vsAverage, hass, { maximumFractionDigits: 0 }),
                  })}</span
                >`
              : nothing
          }
        </button>
      </div>
    `;
  }

  /** The picked forecast day in the top left corner, with its temperatures; a tap goes back to now. */
  private _renderMountainDay(
    day: ForecastDay,
    fahrenheit: boolean,
    bluebird?: { fresh_snow?: number | null },
  ): TemplateResult {
    const hass = this.hass!;
    const temp = (c: number | null | undefined) => {
      if (c === null || c === undefined) return nothing;
      const value = fahrenheit ? (c * 9) / 5 + 32 : Math.abs(c) < 0.5 ? 0 : c;
      return html`<span class="mountain-temp" style="--temp-color: ${temperatureColor(c)}"
        >${formatNumber(value, hass, { maximumFractionDigits: 0 })}°</span
      >`;
    };
    return html`<button
      class="mountain-day"
      title=${localize(hass, 'card.back_to_now')}
      @click=${() => (this._day = undefined)}
    >
      <span class="mountain-day-date"
        >${this._day === 0 ? localize(hass, 'card.today') : formatWeekday(day.date, hass)}<ha-icon
          icon="mdi:close"
        ></ha-icon
      ></span>
      <span class="mountain-day-sub">${formatDate(day.date, hass)}</span>
      ${
        bluebird
          ? html`<span class="mountain-day-bluebird" title=${this._bluebirdTitle(bluebird)}
              ><ha-icon icon="mdi:white-balance-sunny"></ha-icon
              ><span class="bluebird-text">${localize(hass, 'card.bluebird')}</span></span
            >`
          : nothing
      }
      <span class="mountain-day-values"
        >${weatherText(hass, day.conditions)} ${temp(day.temp_max)} ${temp(day.temp_min)}</span
      >
    </button>`;
  }

  /** The danger level as the diamond in the mountain's top left corner, grey without a bulletin. */
  private _renderMountainAvalanche(entity: HassEntity | undefined): TemplateResult | typeof nothing {
    if (!entity) return nothing;
    const hass = this.hass!;
    const bulletin = this._bulletin(entity);
    if (!bulletin) {
      return html`<button
        class="mountain-avalanche none"
        title=${localize(hass, 'card.no_bulletin')}
        aria-label=${localize(hass, 'card.no_bulletin')}
        @click=${() => this._moreInfo(entity)}
      >
        ${avalancheIcon(0)}
        <span class="mountain-avalanche-label">${localize(hass, 'card.no_bulletin_short')}</span>
      </button>`;
    }
    const { level, label, validUntil, expired } = bulletin;
    const title = [
      `${localize(hass, 'card.avalanche')}: ${label}`,
      validUntil
        ? localize(hass, expired ? 'card.avalanche_expired' : 'card.avalanche_valid_until', {
            date: formatDate(validUntil, hass),
          })
        : '',
    ]
      .filter(Boolean)
      .join(' · ');
    return html`<button
      class="mountain-avalanche ${expired ? 'expired' : ''}"
      title=${title}
      aria-label=${title}
      @click=${() => this._moreInfo(entity)}
    >
      ${avalancheIcon(level)}
      <span class="mountain-avalanche-label">${expired ? localize(hass, 'card.avalanche_old') : label}</span>
    </button>`;
  }

  /**
   * The webcams the integration has enabled (picked in its options), in
   * SnowSure's order; through Home Assistant's image proxy (no third-party
   * request from the browser).
   */
  private _renderWebcams(resort: ResortEntities): TemplateResult | typeof nothing {
    const hass = this.hass!;
    const cams = this._webcams(resort);
    // Without webcams the row stays, as one muted tile: cards side by side
    // keep the same height.
    return html`
      <div class="section-title"><span>${localize(hass, 'card.webcams')}</span></div>
      <div class="webcams">
        ${
          cams.length === 0
            ? html`<div class="webcam webcam-empty">
                <ha-icon icon="mdi:webcam-off"></ha-icon><span>${localize(hass, 'card.no_webcams')}</span>
              </div>`
            : nothing
        }
        ${cams.map(
          (cam, index) => html`
            <button class="webcam" @click=${() => (this._webcam = index)}>
              <img src=${cam.attributes.entity_picture as string} alt="" loading="lazy" @load=${this._onTileLoad} />
              <ha-icon class="panorama-badge" icon="mdi:panorama-variant-outline"></ha-icon>
              <span class="webcam-name"
                >${(cam.attributes.camera as string | undefined) ?? ''}${
                  cam.attributes.credit
                    ? html`<span class="webcam-credit">${cam.attributes.credit as string}</span>`
                    : nothing
                }</span
              >
            </button>
          `,
        )}
      </div>
    `;
  }

  /** The webcams the integration has enabled and that have a picture, in SnowSure's order. */
  private _webcams(resort: ResortEntities): HassEntity[] {
    return resort.webcams.filter((cam) => isAvailable(cam) && cam.attributes.entity_picture);
  }

  /** Marks a tile whose picture is a panorama: the tile shows only its middle. */
  private _onTileLoad(ev: Event): void {
    const img = ev.currentTarget as HTMLImageElement;
    img.parentElement?.classList.toggle('panorama', isPanorama(img));
  }

  private _closeWebcam(): void {
    const dialog = this.shadowRoot?.querySelector<HTMLDialogElement>('dialog.webcam-dialog');
    if (dialog?.open && typeof dialog.close === 'function') dialog.close();
    this._webcam = undefined;
    this._pan = undefined;
    this._centred = undefined;
  }

  /** A panorama fills the dialog's height and scrolls sideways, starting in its middle. */
  private _onCamLoad(ev: Event, entityId: string): void {
    const img = ev.currentTarget as HTMLImageElement;
    const view = img.parentElement;
    const body = view?.closest<HTMLElement>('.cam-body');
    if (!view || !body) return;
    const panorama = isPanorama(img);
    body.classList.toggle('panorama', panorama);
    // HA rotates the picture token every 5 minutes, which loads the same camera again.
    if (this._centred !== entityId) view.scrollLeft = panorama ? (view.scrollWidth - view.clientWidth) / 2 : 0;
    this._centred = entityId;
    this._syncPanorama(view);
  }

  /**
   * Arrows show only toward a hidden part, and the overview frames what is in
   * view. Set on the element, not as state: a scroll must not re-render the card.
   */
  private _syncPanorama(view: HTMLElement): void {
    const body = view.closest<HTMLElement>('.cam-body');
    if (!body || view.scrollWidth <= 0) return;
    const max = view.scrollWidth - view.clientWidth;
    body.classList.toggle('at-start', view.scrollLeft <= 1);
    body.classList.toggle('at-end', view.scrollLeft >= max - 1);
    body.style.setProperty('--window-left', `${(view.scrollLeft / view.scrollWidth) * 100}%`);
    body.style.setProperty('--window-width', `${(view.clientWidth / view.scrollWidth) * 100}%`);
  }

  private _camView(el: EventTarget | null): HTMLElement | null | undefined {
    return (el as HTMLElement | null)?.closest('.cam-body')?.querySelector<HTMLElement>('.cam-view');
  }

  /** An arrow turns by most of a screen, so a bit of the last view stays for orientation. */
  private _lookAround(ev: Event, direction: -1 | 1): void {
    const view = this._camView(ev.currentTarget);
    view?.scrollBy({ left: direction * view.clientWidth * 0.8, behavior: 'smooth' });
  }

  /**
   * Pressing beside the frame centres that spot; pressing on the frame grabs it
   * where it was hit. Either way a drag moves the frame along.
   */
  private _onStripDown(ev: PointerEvent): void {
    const strip = ev.currentTarget as HTMLElement;
    const view = this._camView(strip);
    const box = strip.getBoundingClientRect();
    if (ev.button !== 0 || !view || box.width <= 0 || view.scrollWidth <= 0) return;
    strip.setPointerCapture?.(ev.pointerId);
    const scale = box.width / view.scrollWidth;
    const frameLeft = box.left + view.scrollLeft * scale;
    const frameWidth = view.clientWidth * scale;
    const onFrame = ev.clientX >= frameLeft && ev.clientX <= frameLeft + frameWidth;
    this._stripGrab = onFrame ? ev.clientX - (frameLeft + frameWidth / 2) : 0;
    this._centreAt(strip, ev.clientX);
  }

  private _onStripMove(ev: PointerEvent): void {
    if (this._stripGrab !== undefined) this._centreAt(ev.currentTarget as HTMLElement, ev.clientX);
  }

  /** Puts the frame's middle at x, less the offset where it was grabbed. */
  private _centreAt(strip: HTMLElement, x: number): void {
    const view = this._camView(strip);
    const box = strip.getBoundingClientRect();
    if (!view || box.width <= 0) return;
    const at = (x - (this._stripGrab ?? 0) - box.left) / box.width;
    view.scrollLeft = at * view.scrollWidth - view.clientWidth / 2;
  }

  // Touch scrolls natively; a mouse drags, and its wheel turns sideways.
  private _onPanStart(ev: PointerEvent): void {
    const view = ev.currentTarget as HTMLElement;
    const panorama = view.closest('.cam-body')?.classList.contains('panorama');
    if (ev.pointerType !== 'mouse' || ev.button !== 0 || !panorama) return;
    this._pan = { x: ev.clientX, left: view.scrollLeft };
    view.setPointerCapture?.(ev.pointerId);
  }

  private _onPanMove(ev: PointerEvent): void {
    if (this._pan) (ev.currentTarget as HTMLElement).scrollLeft = this._pan.left - (ev.clientX - this._pan.x);
  }

  private _onPanWheel(ev: WheelEvent): void {
    const view = ev.currentTarget as HTMLElement;
    const panorama = view.closest('.cam-body')?.classList.contains('panorama');
    if (!panorama || Math.abs(ev.deltaY) <= Math.abs(ev.deltaX)) return;
    ev.preventDefault();
    view.scrollLeft += ev.deltaY;
  }

  private _renderWebcamDialog(resort: ResortEntities, index: number): TemplateResult | typeof nothing {
    const hass = this.hass!;
    const cams = this._webcams(resort);
    const cam = cams[Math.min(index, cams.length - 1)];
    if (!cam) return nothing;
    const name = (entry: HassEntity) => String(entry.attributes.camera ?? entry.attributes.friendly_name ?? '');
    const credit = cam.attributes.credit as string | undefined;
    const page = cam.attributes.page_url;
    return html`
      <dialog
        class="webcam-dialog"
        aria-label=${name(cam)}
        @close=${this._closeWebcam}
        @click=${(ev: MouseEvent) => {
          if (ev.target === ev.currentTarget) this._closeWebcam();
        }}
      >
        <div class="dialog-header">
          <span class="dialog-title"
            >${name(cam)}${credit ? html`<span class="dialog-subtitle">${credit}</span>` : nothing}</span
          >
          ${
            typeof page === 'string' && page.startsWith('https://')
              ? html`<a
                  class="icon-button"
                  href=${page}
                  target="_blank"
                  rel="noopener noreferrer"
                  title=${localize(hass, 'card.open_in_new_tab')}
                  ><ha-icon icon="mdi:open-in-new"></ha-icon
                ></a>`
              : nothing
          }
          <button
            class="icon-button history"
            title=${localize(hass, 'card.history')}
            @click=${() => {
              // HA's more-info would open under this modal.
              this._closeWebcam();
              this._moreInfo(cam);
            }}
          >
            <ha-icon icon="mdi:chart-box-outline"></ha-icon>
          </button>
          <button class="icon-button close" title=${localize(hass, 'card.close')} @click=${this._closeWebcam}>
            <ha-icon icon="mdi:close"></ha-icon>
          </button>
        </div>
        ${
          cams.length > 1
            ? html`<div class="map-tabs" role="tablist">
                ${cams.map(
                  (entry, i) =>
                    html`<button
                      role="tab"
                      class="map-tab ${entry === cam ? 'active' : ''}"
                      aria-selected=${entry === cam ? 'true' : 'false'}
                      @click=${() => (this._webcam = i)}
                    >
                      ${name(entry)}
                    </button>`,
                )}
              </div>`
            : nothing
        }
        <div class="cam-body">
          <div class="cam-stage">
            <div
              class="cam-view"
              tabindex="0"
              @scroll=${(ev: Event) => this._syncPanorama(ev.currentTarget as HTMLElement)}
              @pointerdown=${this._onPanStart}
              @pointermove=${this._onPanMove}
              @pointerup=${() => (this._pan = undefined)}
              @pointercancel=${() => (this._pan = undefined)}
              @wheel=${this._onPanWheel}
            >
              <img
                src=${cam.attributes.entity_picture as string}
                alt=${name(cam)}
                draggable="false"
                @load=${(ev: Event) => this._onCamLoad(ev, cam.entity_id)}
              />
            </div>
            <button
              class="cam-arrow start"
              title=${localize(hass, 'card.look_left')}
              @click=${(ev: Event) => this._lookAround(ev, -1)}
            >
              <ha-icon icon="mdi:chevron-left"></ha-icon>
            </button>
            <button
              class="cam-arrow end"
              title=${localize(hass, 'card.look_right')}
              @click=${(ev: Event) => this._lookAround(ev, 1)}
            >
              <ha-icon icon="mdi:chevron-right"></ha-icon>
            </button>
          </div>
          <div
            class="cam-overview"
            aria-hidden="true"
            title=${localize(hass, 'card.panorama_overview')}
            @pointerdown=${this._onStripDown}
            @pointermove=${this._onStripMove}
            @pointerup=${() => (this._stripGrab = undefined)}
            @pointercancel=${() => (this._stripGrab = undefined)}
          >
            <img src=${cam.attributes.entity_picture as string} alt="" draggable="false" />
            <span class="cam-window"></span>
          </div>
        </div>
      </dialog>
    `;
  }

  /** SnowSure's terms require the credit with a visible link wherever the data is shown. */
  private _renderFooter(resortUrl: string | null | undefined, resort: ResortEntities): TemplateResult {
    const hass = this.hass!;
    const updated = resort.byKey.updated_at;
    const maps = this._trailMaps(resort);
    const trailMap = this._trailMapPdf(resort, maps[0]) ?? (maps[0]?.attributes.entity_picture as string | undefined);
    const href = resortUrl && resortUrl.startsWith(SNOWSURE_URL) ? resortUrl : SNOWSURE_URL;
    const credits = upstreamCredits([updated]);
    return html`
      <div class="footer">
        <span class="links">
          <a href=${href} target="_blank" rel="noopener noreferrer">${ATTRIBUTION}</a>
          ${
            trailMap
              ? html`<a href=${trailMap} target="_blank" rel="noopener noreferrer" @click=${this._openTrailMap}
                  >${localize(hass, 'card.trail_map')}</a
                >`
              : nothing
          }
        </span>
        <span class="meta">
          ${
            isAvailable(updated)
              ? html`<span>${localize(hass, 'card.updated', { date: formatDate(updated.state, hass) })}</span>`
              : nothing
          }
          <snowsure-credits .credits=${credits} .label=${localize(hass, 'card.sources')}></snowsure-credits>
        </span>
      </div>
    `;
  }
}

if (!customElements.get(ELEMENT_NAME)) {
  customElements.define(ELEMENT_NAME, SnowsureCard);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === ELEMENT_NAME)) {
  window.customCards.push({
    type: ELEMENT_NAME,
    name: 'SnowSure Card',
    description: 'Snow depth, new snow, forecast, avalanche danger and webcams for a SnowSure ski resort.',
    documentationURL: 'https://github.com/timmaurice/snowsure',
    preview: true,
    getEntitySuggestion: (hass: HomeAssistant, entityId: string) => SnowsureCard.getEntitySuggestion(hass, entityId),
  });
}
