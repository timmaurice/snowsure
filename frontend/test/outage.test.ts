import { LitElement } from 'lit';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import '../src/snowsure-card';
import { HomeAssistant, LovelaceCard } from '../src/types';
import { DEVICE, makeHass } from './fixtures';

type Card = LitElement & LovelaceCard;

/** The resort without data; its config entry is in `state`, for `reason`. */
function outage(reason: string | null | Error, language = 'en', state = 'setup_retry') {
  const hass = makeHass({ locale: { language, number_format: 'language' } });
  const states = Object.fromEntries(
    Object.entries(hass.states).map(([id, entity]) => [id, { ...entity, state: 'unavailable', attributes: {} }]),
  );
  const devices = { [DEVICE]: { ...hass.devices[DEVICE], primary_config_entry: 'entry' } };
  const callWS = vi.fn(async () => {
    if (reason instanceof Error) throw reason;
    return [{ entry_id: 'entry', state, error_reason_translation_key: reason }];
  });
  return { hass: { ...hass, states, devices, callWS } as unknown as HomeAssistant, callWS };
}

async function mount(hass: HomeAssistant, tag = 'snowsure-card'): Promise<Card> {
  const card = document.createElement(tag) as Card;
  card.setConfig({ type: `custom:${tag}`, device: DEVICE, devices: [DEVICE] });
  card.hass = hass;
  document.body.appendChild(card);
  await card.updateComplete;
  await new Promise((resolve) => setTimeout(resolve));
  await card.updateComplete;
  return card;
}

const text = (card: Card, selector: string) =>
  card.shadowRoot!.querySelector(selector)?.textContent?.replace(/\s+/g, ' ').trim();

let clock = Date.now();
beforeEach(() => {
  // Past the last question's lifetime, so each test asks anew.
  clock += 3_600_000;
  vi.spyOn(Date, 'now').mockImplementation(() => clock);
});
afterEach(() => {
  document.body.innerHTML = '';
  vi.restoreAllMocks();
});

describe('a resort without data', () => {
  it('says why instead of showing empty tiles, and keeps the credit', async () => {
    const card = await mount(outage('rejected').hass);
    expect(text(card, '.outage')).toBe(
      'No data from SnowSureSnowSure is turning requests away right now. Home Assistant tries again on its own.',
    );
    expect(card.shadowRoot!.querySelector('.stats, .avalanche, .webcams')).toBeNull();
    expect(text(card, '.name')).toBe('Matterhorn Ski Paradise');
    expect(text(card, '.footer a')).toBe('Data by SnowSure.ai');
  });

  it('speaks German, and does not promise that a dropped resort comes back', async () => {
    expect(text(await mount(outage('resort_gone', 'de').hass), '.outage')).toBe(
      'Keine Daten von SnowSureSnowSure kennt dieses Skigebiet nicht mehr. Entferne es und füge es neu hinzu.',
    );
  });

  it.each([null, 'update_failed_timeout'])('says just that it is tried again for the reason %s', async (reason) => {
    expect(text(await mount(outage(reason).hass), '.outage')).toBe(
      'No data from SnowSureHome Assistant tries again on its own.',
    );
  });

  it('promises a new attempt only when Home Assistant makes one', async () => {
    // A rejected key waits for the user.
    expect(text(await mount(outage('key_rejected', 'en', 'setup_error').hass), '.outage')).toBe(
      'No data from SnowSureSnowSure rejected the API key. Enter a new one under Settings > Devices & services.',
    );
    // An outage after a good start, and no answer at all: nobody knows.
    for (const unknown of [outage(null, 'en', 'loaded'), outage(new Error('no answer'))]) {
      clock += 3_600_000;
      expect(text(await mount(unknown.hass), '.outage')).toBe('No data from SnowSure');
      const badge = await mount(unknown.hass, 'snowsure-badge');
      expect(badge.shadowRoot!.querySelector('button')!.title).toBe(
        'Matterhorn Ski Paradise: No data from SnowSure · Data by SnowSure.ai',
      );
    }
  });

  it('shows a reason that comes later, and stops asking once there is data', async () => {
    const { hass, callWS } = outage(null, 'en', 'setup_in_progress');
    let later = () => {};
    vi.spyOn(globalThis, 'setTimeout').mockImplementation(((run: () => void, ms?: number) => {
      if (ms) later = run;
      else queueMicrotask(run);
      return 0;
    }) as typeof setTimeout);
    const badge = await mount(hass, 'snowsure-badge');
    const title = () => badge.shadowRoot!.querySelector('button')!.title;
    expect(title()).toContain('No data from SnowSure ·');
    callWS.mockResolvedValue([
      { entry_id: 'entry', state: 'setup_retry', error_reason_translation_key: 'rejected' },
    ] as never);
    const wait = async () => {
      clock += 30_000;
      later();
      for (let i = 0; i < 5; i++) await badge.updateComplete;
    };
    // No state changes in between.
    await wait();
    expect(title()).toContain('SnowSure is turning requests away right now.');
    badge.hass = makeHass();
    await badge.updateComplete;
    await wait();
    const asked = callWS.mock.calls.length;
    await wait();
    expect(callWS.mock.calls.length).toBe(asked);
  });

  it('has the reason in the tooltip of badge and small card, with one question for all', async () => {
    const { hass, callWS } = outage('unreachable');
    for (const tag of ['snowsure-badge', 'snowsure-tile-card']) {
      const card = await mount(hass, tag);
      expect(text(card, '.facts')).toBe('No data');
      expect(card.shadowRoot!.querySelector('button')!.title).toBe(
        'Matterhorn Ski Paradise: No data from SnowSure. SnowSure cannot be reached right now. ' +
          'Home Assistant tries again on its own. · Data by SnowSure.ai',
      );
    }
    expect(callWS).toHaveBeenCalledTimes(1);
  });

  it('does not ask while there is data', async () => {
    const callWS = vi.fn();
    const card = await mount({ ...makeHass(), callWS });
    expect(card.shadowRoot!.querySelector('.outage')).toBeNull();
    expect(callWS).not.toHaveBeenCalled();
  });
});
