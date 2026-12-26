import type { LitElement } from 'lit';
import { PLATFORM, ResortEntities, isAvailable } from './entities';
import { localize, tryLocalize } from './localize';
import { HomeAssistant } from './types';

/** Whether the resort is set up but has no data at all right now. */
export function hasNoData({ byKey }: ResortEntities): boolean {
  const entities = Object.values(byKey);
  return entities.length > 0 && !entities.some(isAvailable);
}

interface ConfigEntry {
  entry_id: string;
  state: string;
  /** Why it could not load, by the keys coordinator.py gives. */
  error_reason_translation_key?: string | null;
}

/** How long an answer of Home Assistant serves every card on the page. */
const FRESH_MS = 30_000;
let askedAt = 0;
let entries = new Map<string, ConfigEntry>();
/** The cards that show an outage since the last question. */
const showing = new Set<LitElement>();

async function ask(hass: HomeAssistant): Promise<void> {
  askedAt = Date.now();
  try {
    const found = await hass.callWS?.<ConfigEntry[]>({ type: 'config_entries/get', domain: PLATFORM });
    entries = new Map(found?.map((entry) => [entry.entry_id, entry]));
  } catch {
    // Without an answer the cards say that there is no data, not why.
  }
  showing.forEach((card) => card.requestUpdate());
  // The reason comes or changes without a state change, so a card would not render by itself. One that still shows the
  // outage then asks again; without any the questions end.
  setTimeout(() => {
    const cards = [...showing];
    showing.clear();
    cards.filter((card) => card.isConnected).forEach((card) => card.requestUpdate());
  }, FRESH_MS);
}

/**
 * Why a resort has no data and whether it comes back by itself, in words; empty when neither is known. Both come from
 * its config entry, which has them only when the resort could not be loaded at all: in an outage that begins later
 * it still counts as loaded.
 */
export function outageText(hass: HomeAssistant, device: string, card: LitElement): string {
  showing.add(card);
  if (Date.now() - askedAt >= FRESH_MS) ask(hass);
  const entry = entries.get(hass.devices?.[device]?.primary_config_entry ?? '');
  const key = entry?.error_reason_translation_key;
  // Home Assistant also retries a resort SnowSure dropped, but that does not bring it back.
  const retrying = entry?.state === 'setup_retry' && key !== 'resort_gone';
  return [key && tryLocalize(hass, `outage.${key}`), retrying && localize(hass, 'outage.retrying')]
    .filter(Boolean)
    .join(' ');
}
