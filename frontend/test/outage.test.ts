import { LitElement } from 'lit';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import '../src/snowsure-card';
import { HomeAssistant, LovelaceCard } from '../src/types';
import { DEVICE, makeHass } from './fixtures';

type Card = LitElement & LovelaceCard;

/** The resort without data; its config entry failed for `reason`. */
function outage(reason: string | null | Error, language = 'en') {
  const hass = makeHass({ locale: { language, number_format: 'language' } });
  const states = Object.fromEntries(
    Object.entries(hass.states).map(([id, entity]) => [id, { ...entity, state: 'unavailable', attributes: {} }]),
  );
  const devices = { [DEVICE]: { ...hass.devices[DEVICE], primary_config_entry: 'entry' } };
  const callWS = vi.fn(async () => {
    if (reason instanceof Error) throw reason;
    return [{ entry_id: 'entry', error_reason_translation_key: reason }];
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

  it.each([null, 'update_failed_timeout', new Error('no answer')])('says just that for %s', async (reason) => {
    expect(text(await mount(outage(reason).hass), '.outage')).toBe(
      'No data from SnowSureHome Assistant tries again on its own.',
    );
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
