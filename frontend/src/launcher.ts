import { LitElement, PropertyValues, TemplateResult, html, nothing, unsafeCSS } from 'lit';
import { property, state } from 'lit/decorators.js';
import {
  HomeAssistant,
  LovelaceCard,
  LovelaceCardEditor,
  LovelaceGridOptions,
  SnowsureCardConfig,
  StatKey,
} from './types';
import { DEFAULTS, ELEMENT_NAME, STAT_KEYS, withoutDefaults } from './defaults';
import { ResortEntities, affectsCard, isAvailable, resortEntities, snowsureDevices } from './entities';
import { formatDate, formatNumber, toNumber } from './format';
import { statIcon } from './icons';
import { ATTRIBUTION } from './credits';
import { localize } from './localize';
import { hasNoData, outageText } from './outage';
import { seasonOpening, statValue } from './stats';
import { fireEvent } from './utils';
import styles from './styles/launcher.styles.scss';

export const TILE_ELEMENT_NAME = 'snowsure-tile-card';
export const BADGE_ELEMENT_NAME = 'snowsure-badge';
const TILE_STATS: StatKey[] = ['depth_summit', 'snowfall_24h'];
const BADGE_STATS: StatKey[] = ['depth_summit'];
const DOCS = 'https://github.com/timmaurice/snowsure';

export interface LauncherConfig {
  type: string;
  /** Badge: device_id of a SnowSure resort. */
  device?: string;
  /** Small card: device_ids in the order of its rows; unset or empty is every resort. */
  devices?: string[];
  /** Badge: own name instead of the resort's. */
  name?: string;
  /** Badge: false leaves the name out. */
  show_name?: boolean;
  /** Values to show, in this order, by the resort card's tile keys. */
  stats?: StatKey[];
  /** Options for the resort card in the dialog. */
  card?: Partial<SnowsureCardConfig>;
}

declare global {
  interface Window {
    customBadges?: { type: string; name: string; description: string; documentationURL?: string; preview?: boolean }[];
  }
}

/** What a badge or a row shows of a resort. */
interface ResortSummary {
  device: string;
  name: string;
  open?: boolean;
  /** "Open", "Closed" or, before the season, when it opens; empty while SnowSure does not say. */
  status: string;
  /** The configured values the resort has right now. */
  values: { key: StatKey; value: string }[];
  score: number | null;
  color?: string;
  /** All of it in words, for the tooltip and screen readers, with the credit. */
  label: string;
}

/** Resorts in short; a tap opens the full resort card in a wide dialog over the dashboard. */
abstract class SnowsureLauncher extends LitElement {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() protected _config?: LauncherConfig;
  /** The resort card in the dialog, while that is open. */
  @state() private _card?: LovelaceCard;
  /** The resort in it, for screen readers. */
  private _cardName = '';

  static styles = unsafeCSS(styles);

  protected abstract readonly _defaultStats: StatKey[];
  protected abstract _renderContent(): TemplateResult;

  /** Never throws for a missing device: the picker preview must not turn into an error card. */
  public setConfig(config: LauncherConfig): void {
    if (!config || typeof config !== 'object') throw new Error('Invalid configuration');
    this._config = config;
  }

  // The card in the dialog also renders by its own clock, so it gets every `hass`.
  protected shouldUpdate(changed: PropertyValues): boolean {
    return Boolean(this._card) || affectsCard(changed, this.hass);
  }

  protected willUpdate(): void {
    if (this._card) this._card.hass = this.hass;
  }

  protected render(): TemplateResult | typeof nothing {
    if (!this.hass || !this._config) return nothing;
    return html`${this._renderContent()}${this._card ? this._renderDialog() : nothing}`;
  }

  /** The resort of a device, or undefined when SnowSure has none there (removed, or not set up). */
  protected _resort(device: string): ResortSummary | undefined {
    const hass = this.hass!;
    const resort = resortEntities(hass, device);
    const { byKey } = resort;
    if (!Object.keys(byKey).length) return undefined;
    const { name: own, stats } = this._config!;
    const entry = hass.devices?.[device];
    const name = own || entry?.name_by_user || entry?.name || 'SnowSure';
    const { score } = byKey;
    const status = this._status(byKey);
    const values = (Array.isArray(stats) ? stats : this._defaultStats)
      .filter((key) => STAT_KEYS.includes(key) && isAvailable(byKey[key]))
      .map((key) => ({ key, value: statValue(hass, key, byKey[key]) }));
    const outage =
      hasNoData(resort) && [localize(hass, 'outage.title'), outageText(hass, device, this)].filter(Boolean).join('. ');
    const facts = [outage, status, ...values.map(({ key, value }) => `${localize(hass, `card.${key}`)} ${value}`)];
    return {
      device,
      name,
      open: isAvailable(byKey.open) ? byKey.open.state === 'on' : undefined,
      status,
      values,
      score: isAvailable(score) ? toNumber(score.state) : null,
      color: isAvailable(score) ? (score.attributes.rating_color as string | undefined) : undefined,
      label: `${name}: ${facts.filter(Boolean).join(', ') || localize(hass, 'launcher.unavailable')} · ${ATTRIBUTION}`,
    };
  }

  private _status(byKey: ResortEntities['byKey']): string {
    if (!isAvailable(byKey.open)) return '';
    if (byKey.open.state === 'on') return localize(this.hass, 'card.open');
    const opening = seasonOpening(byKey);
    return opening
      ? localize(this.hass, 'card.season_opens', { date: formatDate(opening, this.hass) })
      : localize(this.hass, 'card.closed');
  }

  /** The SnowSure score where a tile or badge has its icon; a mountain without one. */
  protected _renderScore({ score }: ResortSummary): TemplateResult {
    return html`<span class="score"
      >${
        score === null
          ? html`<ha-icon icon="mdi:image-filter-hdr"></ha-icon>`
          : formatNumber(score, this.hass, { maximumFractionDigits: 0 })
      }</span
    >`;
  }

  /**
   * The values, each with its icon ("102 cm" alone does not say where). Room is short, so the status shows only while
   * the resort is closed.
   */
  protected _renderFacts({ values, status, open }: ResortSummary): TemplateResult {
    const closed = open === false;
    return html`<span class="facts"
      >${closed ? html`<span class="fact">${status}</span>` : nothing}${values.map(
        ({ key, value }) => html`<span class="fact">${statIcon(key)}${value}</span>`,
      )}${closed || values.length ? nothing : status || localize(this.hass, 'launcher.unavailable')}</span
    >`;
  }

  protected _open({ device, name: shown }: ResortSummary): void {
    this._cardName = shown;
    const { name, card: options } = this._config!;
    const card = document.createElement(ELEMENT_NAME) as LovelaceCard;
    card.setConfig({ title: name, ...options, type: `custom:${ELEMENT_NAME}`, device });
    this._card = card;
  }

  private _close = (): void => {
    const dialog = this.shadowRoot?.querySelector('dialog');
    if (dialog?.open && typeof dialog.close === 'function') dialog.close();
    this._card = undefined;
  };

  private _renderDialog(): TemplateResult {
    // HA's more-info would open under this modal, so it closes before the event reaches Home Assistant.
    return html`<dialog
      aria-label=${this._cardName}
      @close=${this._close}
      @hass-more-info=${this._close}
      @click=${(ev: Event) => !ev.composedPath().includes(this._card!) && this._close()}
    >
      <div class="bar">
        <button
          class="close"
          title=${localize(this.hass, 'card.close')}
          aria-label=${localize(this.hass, 'card.close')}
        >
          <ha-icon icon="mdi:close"></ha-icon>
        </button>
      </div>
      ${this._card}
    </dialog>`;
  }

  protected updated(): void {
    const dialog = this.shadowRoot?.querySelector('dialog');
    if (!dialog || dialog.open) return;
    // A modal in the top layer escapes the dashboard's stacking and overflow.
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
  }

  // Leaving the view (browser back) drops the dialog from the top layer but keeps it open: back would show it inline.
  public disconnectedCallback(): void {
    super.disconnectedCallback();
    this._close();
  }
}

/** Resorts as rows in the size of Home Assistant's tile card: score, name, status and values. */
export class SnowsureTileCard extends SnowsureLauncher implements LovelaceCard {
  protected readonly _defaultStats = TILE_STATS;

  public static getStubConfig(): Record<string, unknown> {
    return {};
  }

  public static async getConfigElement(): Promise<LovelaceCardEditor> {
    return document.createElement(`${TILE_ELEMENT_NAME}-editor`) as LovelaceCardEditor;
  }

  private get _devices(): string[] {
    const picked = this._config?.devices;
    return Array.isArray(picked) && picked.length ? picked : snowsureDevices(this.hass);
  }

  public getCardSize(): number {
    return Math.max(this._devices.length, 1);
  }

  public getGridOptions(): LovelaceGridOptions {
    return { columns: 6, min_columns: 3, rows: 'auto', min_rows: 1 };
  }

  protected _renderContent(): TemplateResult {
    const rows = this._devices.map((device) => this._resort(device));
    return html`<ha-card>
      ${rows.map((row) =>
        row ? this._renderRow(row) : html`<div class="row hint">${localize(this.hass, 'launcher.not_found')}</div>`,
      )}
      ${rows.length ? nothing : html`<div class="row hint">${localize(this.hass, 'compare.empty')}</div>`}
    </ha-card>`;
  }

  private _renderRow(resort: ResortSummary): TemplateResult {
    const { name, open, color, label } = resort;
    return html`<button
      class="row"
      style=${color && open !== false ? `--score-color: ${color}` : nothing}
      title=${label}
      aria-label=${label}
      aria-haspopup="dialog"
      @click=${() => this._open(resort)}
    >
      ${this._renderScore(resort)}
      <span class="info"><span class="name">${name}</span>${this._renderFacts(resort)}</span>
    </button>`;
  }
}

/** One resort in a view's badge row. */
export class SnowsureBadge extends SnowsureLauncher {
  protected readonly _defaultStats = BADGE_STATS;

  public static async getConfigElement(): Promise<LovelaceCardEditor> {
    return document.createElement(`${BADGE_ELEMENT_NAME}-editor`) as LovelaceCardEditor;
  }

  public static getStubConfig(hass?: HomeAssistant, entities?: string[]): Record<string, unknown> {
    const [device] = snowsureDevices(hass, entities);
    return device ? { device } : {};
  }

  protected _renderContent(): TemplateResult {
    const { device, show_name: showName } = this._config!;
    const resort = device ? this._resort(device) : undefined;
    if (!resort) {
      const hint = localize(this.hass, device ? 'launcher.not_found' : 'launcher.select');
      return html`<div class="badge"><ha-icon icon="mdi:alert-circle-outline"></ha-icon>${hint}</div>`;
    }
    return html`<button
      class="badge"
      style=${resort.color && resort.open !== false ? `--score-color: ${resort.color}` : nothing}
      title=${resort.label}
      aria-label=${resort.label}
      aria-haspopup="dialog"
      @click=${() => this._open(resort)}
    >
      ${this._renderScore(resort)}
      <span class="info"
        >${showName === false ? nothing : html`<span class="name">${resort.name}</span>`}${this._renderFacts(resort)}</span
      >
    </button>`;
  }
}

const CARD_TOGGLES = Object.keys(DEFAULTS).filter((key) => key.startsWith('show_'));

/** The resort (badge) or resorts, the values and what the card in the dialog shows. */
abstract class SnowsureLauncherEditor extends LitElement implements LovelaceCardEditor {
  @property({ attribute: false }) public hass?: HomeAssistant;
  @state() private _config?: LauncherConfig;

  protected abstract readonly _defaultStats: StatKey[];
  protected abstract readonly _badge: boolean;

  public setConfig(config: LauncherConfig): void {
    this._config = config;
  }

  public schema(): Record<string, unknown>[] {
    const label = (key: string) => localize(this.hass, key);
    return [
      ...(this._badge
        ? [
            { name: 'device', selector: { device: { filter: [{ integration: 'snowsure' }] } } },
            { name: 'name', selector: { text: {} } },
            { name: 'show_name', selector: { boolean: {} } },
          ]
        : [{ name: 'devices', selector: { device: { multiple: true, filter: [{ integration: 'snowsure' }] } } }]),
      {
        name: 'stats',
        selector: {
          select: {
            multiple: true,
            reorder: true,
            mode: 'dropdown',
            options: STAT_KEYS.map((key) => ({ value: key, label: label(`card.${key}`) })),
          },
        },
      },
      {
        type: 'expandable',
        name: 'card',
        title: label('launcher.editor.card'),
        icon: 'mdi:arrow-expand-all',
        schema: CARD_TOGGLES.map((name) => ({ name, selector: { boolean: {} } })),
      },
    ];
  }

  private _computeLabel = ({ name }: { name: string }): string => {
    if (name === 'devices') return localize(this.hass, 'compare.editor.devices');
    const own = ['name', 'show_name', 'stats', 'card'].includes(name);
    return localize(this.hass, `${own ? 'launcher.editor' : 'editor'}.${name}`);
  };

  private _valueChanged(ev: CustomEvent<{ value: Partial<LauncherConfig> }>): void {
    ev.stopPropagation();
    if (!this._config) return;
    const config = { ...this._config, ...ev.detail.value };
    if (!config.device) delete config.device;
    if (!config.devices?.length) delete config.devices;
    if (!config.name) delete config.name;
    if (config.show_name !== false) delete config.show_name;
    if (config.stats?.join() === this._defaultStats.join()) delete config.stats;
    const card = withoutDefaults({ ...config.card } as SnowsureCardConfig);
    if (Object.keys(card).length) config.card = card;
    else delete config.card;
    this._config = config;
    fireEvent(this, 'config-changed', { config });
  }

  protected render(): TemplateResult | typeof nothing {
    if (!this.hass || !this._config) return nothing;
    const data = {
      ...(this._badge ? { show_name: true } : {}),
      stats: this._defaultStats,
      ...this._config,
      card: { ...DEFAULTS, ...this._config.card },
    };
    return html`<ha-form
      .hass=${this.hass}
      .data=${data}
      .schema=${this.schema()}
      .computeLabel=${this._computeLabel}
      @value-changed=${this._valueChanged}
    ></ha-form>`;
  }
}

export class SnowsureTileCardEditor extends SnowsureLauncherEditor {
  protected readonly _defaultStats = TILE_STATS;
  protected readonly _badge = false;
}

export class SnowsureBadgeEditor extends SnowsureLauncherEditor {
  protected readonly _defaultStats = BADGE_STATS;
  protected readonly _badge = true;
}

for (const [tag, element] of [
  [TILE_ELEMENT_NAME, SnowsureTileCard],
  [BADGE_ELEMENT_NAME, SnowsureBadge],
  [`${TILE_ELEMENT_NAME}-editor`, SnowsureTileCardEditor],
  [`${BADGE_ELEMENT_NAME}-editor`, SnowsureBadgeEditor],
] as [string, CustomElementConstructor][]) {
  if (!customElements.get(tag)) customElements.define(tag, element);
}

window.customCards = window.customCards || [];
if (!window.customCards.some((card) => card.type === TILE_ELEMENT_NAME)) {
  window.customCards.push({
    type: TILE_ELEMENT_NAME,
    name: 'SnowSure Tile',
    description: 'SnowSure ski resorts, one short row each; a tap opens the full card in a wide dialog.',
    documentationURL: DOCS,
    preview: true,
  });
}
window.customBadges = window.customBadges || [];
if (!window.customBadges.some((badge) => badge.type === BADGE_ELEMENT_NAME)) {
  window.customBadges.push({
    type: BADGE_ELEMENT_NAME,
    name: 'SnowSure Badge',
    description: 'A SnowSure ski resort with its snow depth; a tap opens the full card in a wide dialog.',
    documentationURL: DOCS,
    preview: true,
  });
}
