import type { LitElement } from 'lit';
import { PLATFORM, ResortEntities, isAvailable } from './entities';
import { localize, tryLocalize } from './localize';
import { HomeAssistant } from './types';

/** Whether the resort is set up but has no data at all right now. */
export function hasNoData({ byKey }: ResortEntities): boolean {
  const entities = Object.values(byKey);
  return entities.length > 0 && !entities.some(isAvailable);
}

/** One question to Home Assistant serves every card on the page for this long. */
const FRESH_MS = 30_000;
let askedAt = 0;
/** Why each config entry could not load, by the translation keys coordinator.py gives. */
let reasons = new Map<string, string | null | undefined>();
/** Cards to render again with the answer, while it is on its way. */
let waiting: Set<LitElement> | undefined;

async function ask(hass: HomeAssistant): Promise<void> {
  askedAt = Date.now();
  const cards = (waiting = new Set());
  try {
    const entries = await hass.callWS?.<{ entry_id: string; error_reason_translation_key?: string | null }[]>({
      type: 'config_entries/get',
      domain: PLATFORM,
    });
    reasons = new Map(entries?.map((entry) => [entry.entry_id, entry.error_reason_translation_key]));
  } catch {
    // Without an answer the cards say that there is no data, not why.
  }
  waiting = undefined;
  cards.forEach((card) => card.requestUpdate());
}

/**
 * Why a resort has no data, in words. The reason comes from its config entry, which has one only when the resort
 * could not be loaded at all: with an outage that begins later there is none.
 */
export function outageText(hass: HomeAssistant, device: string, card: LitElement): string {
  if (Date.now() - askedAt > FRESH_MS) ask(hass);
  waiting?.add(card);
  const key = reasons.get(hass.devices?.[device]?.primary_config_entry ?? '');
  const reason = key ? tryLocalize(hass, `outage.${key}`) : undefined;
  // A resort SnowSure dropped does not come back by waiting.
  return [reason, key === 'resort_gone' ? '' : localize(hass, 'outage.retrying')].filter(Boolean).join(' ');
}
