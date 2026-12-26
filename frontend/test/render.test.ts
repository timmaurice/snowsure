import { LitElement } from 'lit';
import { afterEach, describe, expect, it, vi } from 'vitest';
import '../src/snowsure-card';
import { HomeAssistant, LovelaceCard } from '../src/types';
import { DEVICE, makeHass } from './fixtures';

type Card = LitElement & LovelaceCard;

/** Mounts a card and returns a function that hands it the next `hass` and says whether it rendered. */
async function mount(tag: string, hass: HomeAssistant): Promise<(next: HomeAssistant) => Promise<boolean>> {
  const card = document.createElement(tag) as Card;
  card.setConfig({ type: `custom:${tag}`, device: DEVICE, devices: [DEVICE] });
  document.body.appendChild(card);
  card.hass = hass;
  await card.updateComplete;
  const render = vi.spyOn(card as unknown as { render: () => unknown }, 'render');
  return async (next) => {
    render.mockClear();
    card.hass = next;
    await card.updateComplete;
    return render.mock.calls.length > 0;
  };
}

/** What HA does on a state change: a new `hass` and a new object for the changed entity. */
const withState = (hass: HomeAssistant, id: string, state: string): HomeAssistant => ({
  ...hass,
  states: { ...hass.states, [id]: { ...hass.states[id], entity_id: id, state } },
});

afterEach(() => {
  document.body.innerHTML = '';
  vi.useRealTimers();
});

describe.each(['snowsure-card', 'snowsure-compare-card', 'snowsure-tile-card', 'snowsure-badge'])(
  '%s renders only for its own changes',
  (tag) => {
    it('skips state changes of other entities', async () => {
      const hass = makeHass();
      const rendersFor = await mount(tag, hass);
      const other = withState(hass, 'sensor.power', '231');
      expect(await rendersFor(other)).toBe(false);
      expect(await rendersFor(withState(other, 'sensor.matterhorn_score', '80'))).toBe(true);
    });

    it('renders when a SnowSure entity gets its first state', async () => {
      const hass = makeHass();
      const states = { ...hass.states };
      delete states['sensor.matterhorn_score'];
      const rendersFor = await mount(tag, { ...hass, states });
      expect(await rendersFor(hass)).toBe(true);
    });

    it('renders for a new registry, device name, locale and language', async () => {
      const hass = makeHass();
      const rendersFor = await mount(tag, hass);
      for (const next of [
        { ...hass, entities: { ...hass.entities } },
        { ...hass, devices: { ...hass.devices } },
        { ...hass, locale: { ...hass.locale!, language: 'de' } },
        { ...hass, language: 'de' },
      ]) {
        expect(await rendersFor(next)).toBe(true);
        await rendersFor(hass);
      }
    });
  },
);

it('renders the resort card once a minute, so a bulletin can expire without a state change', async () => {
  vi.useFakeTimers({ toFake: ['Date'] });
  const hass = makeHass();
  const rendersFor = await mount('snowsure-card', hass);
  vi.setSystemTime(Date.now() + 59_000);
  expect(await rendersFor({ ...hass })).toBe(false);
  vi.setSystemTime(Date.now() + 1_000);
  expect(await rendersFor({ ...hass })).toBe(true);
});
