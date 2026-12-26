import { LitElement } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/snowsure-card';
import { SnowsureBadge, SnowsureTileCard } from '../src/launcher';
import type { SnowsureBadgeEditor } from '../src/launcher';
import { HomeAssistant, LovelaceCard, SnowsureCardConfig } from '../src/types';
import { DEVICE, makeHass } from './fixtures';

type Launcher = LitElement & LovelaceCard;
const TILE = 'snowsure-tile-card';
const BADGE = 'snowsure-badge';

async function mount(tag: string, config: object = {}, hass: HomeAssistant = makeHass()): Promise<Launcher> {
  const el = document.createElement(tag) as Launcher;
  el.setConfig({ type: `custom:${tag}`, ...(tag === BADGE ? { device: DEVICE } : { devices: [DEVICE] }), ...config });
  el.hass = hass;
  document.body.appendChild(el);
  await el.updateComplete;
  return el;
}

const $ = (el: LitElement, selector: string) => el.shadowRoot!.querySelector<HTMLElement>(selector);
const text = (el: LitElement, selector: string) => $(el, selector)?.textContent?.replace(/\s+/g, ' ').trim();
const facts = (el: LitElement) =>
  [...el.shadowRoot!.querySelectorAll('.fact')].map((fact) => fact.textContent!.replace(/\s+/g, ' ').trim());

const withStates = (changes: Record<string, string>): HomeAssistant => {
  const hass = makeHass();
  const states = { ...hass.states };
  for (const [id, state] of Object.entries(changes)) states[id] = { ...states[id], state };
  return { ...hass, states };
};

/** Opens the dialog and returns the resort card in it. */
async function open(el: Launcher): Promise<Launcher & { _config: SnowsureCardConfig }> {
  $(el, 'button')!.click();
  await el.updateComplete;
  const card = $(el, 'dialog snowsure-card') as unknown as Launcher & { _config: SnowsureCardConfig };
  await card.updateComplete;
  return card;
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('snowsure-tile-card', () => {
  it('shows score, name, status and values of a resort in one row', async () => {
    const el = await mount(TILE);
    expect(text(el, '.score')).toBe('33');
    expect($(el, '.row')!.getAttribute('style')).toContain('#0d9488');
    expect(text(el, '.name')).toBe('Matterhorn Ski Paradise');
    expect(facts(el)).toEqual(['78 cm', '1.8 cm']);
    expect($(el, 'button')!.title).toBe(
      'Matterhorn Ski Paradise: Open, Summit 78 cm, New snow last 24h 1.8 cm · Data by SnowSure.ai',
    );
  });

  it('shows the picked values in their order, and leaves out what has no data', async () => {
    // The lifts are unknown in the fixture, the last one is no value at all.
    const el = await mount(TILE, { stats: ['runs_open', 'lifts_open', 'depth_base', 'nonsense'] });
    expect(facts(el)).toEqual(['43 / 144', '31 cm']);
    // Open and nothing else to say: then it says that.
    expect(text(await mount(TILE, { stats: [] }), '.facts')).toBe('Open');
  });

  it('says when a closed resort opens, and just "Closed" once that is past', async () => {
    const closed = (date: string) =>
      withStates({ 'binary_sensor.matterhorn_open': 'off', 'sensor.matterhorn_season_opening': date });
    expect(facts(await mount(TILE, {}, closed('2999-11-28')))[0]).toBe('Season opens Nov 28');
    expect(facts(await mount(TILE, {}, closed('2001-11-28')))[0]).toBe('Closed');
  });

  it('says so without any data, a known resort or a picked one', async () => {
    const hass = makeHass();
    const gone = Object.fromEntries(
      Object.entries(hass.states).map(([id, entity]) => [id, { ...entity, state: 'unavailable' }]),
    );
    const silent = await mount(TILE, {}, { ...hass, states: gone });
    expect(text(silent, '.facts')).toBe('No data');
    expect($(silent, '.score ha-icon')).not.toBeNull();
    expect(text(await mount(TILE, { devices: ['removed'] }), '.hint')).toBe('Ski resort not found');
    expect(text(await mount(TILE, { devices: [] }, makeHass({ entities: {} })), '.hint')).toBe(
      'No SnowSure resorts set up yet.',
    );
  });

  it('has a row per resort, in the picked order or all of them, and opens the tapped one', async () => {
    const hass = makeHass();
    const second = 'sensor.verbier_score';
    const two: HomeAssistant = {
      ...hass,
      states: { ...hass.states, [second]: { entity_id: second, state: '71', attributes: {} } },
      entities: {
        ...hass.entities,
        [second]: { entity_id: second, platform: 'snowsure', device_id: 'verbier', translation_key: 'score' },
      },
      devices: { ...hass.devices, verbier: { id: 'verbier', name: 'Verbier' } },
    };
    const names = (el: Launcher) => [...el.shadowRoot!.querySelectorAll('.row .name')].map((name) => name.textContent);
    expect(names(await mount(TILE, { devices: undefined }, two))).toEqual(['Matterhorn Ski Paradise', 'Verbier']);
    const el = await mount(TILE, { devices: ['verbier', DEVICE] }, two);
    expect(names(el)).toEqual(['Verbier', 'Matterhorn Ski Paradise']);
    el.shadowRoot!.querySelectorAll<HTMLElement>('.row')[1].click();
    await el.updateComplete;
    expect(($(el, 'snowsure-card') as unknown as { _config: SnowsureCardConfig })._config.device).toBe(DEVICE);
  });
});

describe('snowsure-badge', () => {
  it('asks for a resort without one, and says when it is gone', async () => {
    expect(text(await mount(BADGE, { device: undefined }), '.badge')).toBe('Select a ski resort');
    expect(text(await mount(BADGE, { device: 'removed' }), '.badge')).toBe('Ski resort not found');
  });

  it('shows name and summit depth, and the status only while closed', async () => {
    const el = await mount(BADGE);
    expect(text(el, '.name')).toBe('Matterhorn Ski Paradise');
    expect(text(el, '.score')).toBe('33');
    expect(facts(el)).toEqual(['78 cm']);
    const closed = withStates({
      'binary_sensor.matterhorn_open': 'off',
      'sensor.matterhorn_season_opening': '2001-01-01',
    });
    expect(facts(await mount(BADGE, {}, closed))).toEqual(['Closed', '78 cm']);
  });

  it('takes an own name, for the card in the dialog too', async () => {
    const el = await mount(BADGE, { name: 'Zermatt' });
    expect(text(el, '.name')).toBe('Zermatt');
    expect(text(await open(el), '.header .name')).toBe('Zermatt');
  });

  it('can hide the name, which stays in its label', async () => {
    const el = await mount(BADGE, { show_name: false });
    expect($(el, '.name')).toBeNull();
    expect($(el, 'button')!.getAttribute('aria-label')).toContain('Matterhorn Ski Paradise');
  });
});

describe.each([TILE, BADGE])('%s dialog', (tag) => {
  it('opens the resort card with its options, for the same resort', async () => {
    const el = await mount(tag, { card: { show_webcams: false, device: 'other' } });
    expect($(el, 'dialog')).toBeNull();
    const card = await open(el);
    expect($(el, 'dialog')!.hasAttribute('open')).toBe(true);
    expect($(el, 'dialog')!.getAttribute('aria-label')).toBe('Matterhorn Ski Paradise');
    expect(card._config).toMatchObject({ device: DEVICE, show_webcams: false, show_forecast: true });
    expect(text(card, '.header .name')).toBe('Matterhorn Ski Paradise');
    // The credit SnowSure's terms ask for, with its link.
    expect($(card, '.footer a')!.getAttribute('href')).toContain('snowsure.ai');
  });

  it('keeps the open card up to date', async () => {
    const el = await mount(tag);
    const card = await open(el);
    el.hass = withStates({ 'sensor.matterhorn_score': '80' });
    await el.updateComplete;
    await card.updateComplete;
    expect(text(card, '.score-value')).toBe('80');
  });

  it('closes on the X and beside the card, not on the card', async () => {
    const el = await mount(tag);
    const card = await open(el);
    card.click();
    await el.updateComplete;
    expect($(el, 'dialog')).not.toBeNull();
    for (const target of ['.close', 'dialog']) {
      if (!$(el, 'dialog')) await open(el);
      $(el, target)!.click();
      await el.updateComplete;
      expect($(el, 'dialog')).toBeNull();
    }
  });

  it("closes before Home Assistant opens its more-info, and passes the card's event on", async () => {
    const el = await mount(tag);
    const card = await open(el);
    const heard = vi.fn();
    document.body.addEventListener('hass-more-info', heard, { once: true });
    $(card, '.chip.open')!.click();
    await el.updateComplete;
    expect(heard.mock.calls[0][0].detail).toEqual({ entityId: 'binary_sensor.matterhorn_open' });
    expect($(el, 'dialog')).toBeNull();
  });

  it('leaves the dialog open when Escape closes a pop-up of the card', async () => {
    const hass = makeHass();
    const score = hass.states['sensor.matterhorn_score'];
    score.attributes = { ...score.attributes, breakdown: { depth: 4 }, breakdown_max: { depth: 10 } };
    const card = await open(await mount(tag, {}, hass));
    // The browser closes a dialog on Escape unless a handler prevents it.
    const escape = () => {
      const ev = new KeyboardEvent('keydown', { key: 'Escape', cancelable: true });
      window.dispatchEvent(ev);
      return ev.defaultPrevented;
    };
    $(card, '.score')!.click();
    expect([escape(), escape()]).toEqual([true, false]);
    const credits = $(card, 'snowsure-credits') as LitElement;
    await credits.updateComplete;
    $(credits, 'button')!.click();
    expect([escape(), escape()]).toEqual([true, false]);
  });

  it('closes when it leaves the page', async () => {
    const el = await mount(tag);
    await open(el);
    el.remove();
    document.body.appendChild(el);
    await el.updateComplete;
    expect($(el, 'dialog')).toBeNull();
  });
});

describe('pickers and editors', () => {
  it('registers both, the card for all resorts and the badge for one', () => {
    expect(window.customCards!.map((card) => card.type)).toContain(TILE);
    expect(window.customBadges!.map((badge) => badge.type)).toContain(BADGE);
    expect(SnowsureTileCard.getStubConfig()).toEqual({});
    expect(SnowsureBadge.getStubConfig(makeHass())).toEqual({ device: DEVICE });
    expect(SnowsureBadge.getStubConfig(makeHass({ entities: {} }))).toEqual({});
  });

  it('offers a name for the badge and several resorts for the card, and every field has a text', async () => {
    const names = async (Editor: { getConfigElement(): Promise<HTMLElement> }) => {
      const editor = (await Editor.getConfigElement()) as SnowsureBadgeEditor;
      editor.hass = makeHass();
      editor.setConfig({ type: 'x' });
      document.body.appendChild(editor);
      await editor.updateComplete;
      const form = editor.shadowRoot!.querySelector('ha-form') as unknown as {
        schema: { name: string; schema?: { name: string }[] }[];
        computeLabel: (item: { name: string }) => string;
      };
      const items = form.schema.flatMap((item) => [item, ...(item.schema ?? [])]);
      for (const item of items) expect(form.computeLabel(item)).not.toMatch(/editor\./);
      return form.schema.map((item) => item.name);
    };
    expect(await names(SnowsureBadge)).toEqual(['device', 'name', 'show_name', 'stats', 'card']);
    expect(await names(SnowsureTileCard)).toEqual(['devices', 'stats', 'card']);
  });

  it('writes only what differs from the defaults', async () => {
    const editor = (await SnowsureBadge.getConfigElement()) as SnowsureBadgeEditor;
    editor.hass = makeHass();
    // `forecast_days` has no field here, set in YAML it stays.
    editor.setConfig({ type: 'custom:snowsure-badge', device: DEVICE, card: { forecast_days: 5 } });
    document.body.appendChild(editor);
    await editor.updateComplete;
    const form = editor.shadowRoot!.querySelector('ha-form') as unknown as HTMLElement & {
      data: { card: Record<string, unknown> };
    };
    const changed = vi.fn();
    editor.addEventListener('config-changed', changed);
    const change = (value: object) =>
      form.dispatchEvent(new CustomEvent('value-changed', { detail: { value: { ...form.data, ...value } } }));
    change({ name: '' });
    expect(changed.mock.lastCall![0].detail.config).toEqual({
      type: 'custom:snowsure-badge',
      device: DEVICE,
      card: { forecast_days: 5 },
    });
    change({ show_name: false, card: { ...form.data.card, forecast_days: 7, show_webcams: false } });
    expect(changed.mock.lastCall![0].detail.config).toEqual({
      type: 'custom:snowsure-badge',
      device: DEVICE,
      show_name: false,
      card: { show_webcams: false },
    });
  });
});
