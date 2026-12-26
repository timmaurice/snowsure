import { ResortEntities, isAvailable } from './entities';
import { entityDigits, formatNumber, localToday, toNumber } from './format';
import { HassEntity, HomeAssistant, StatKey } from './types';
import { snowQualityText } from './weather';

/** A numeric state with its unit, formatted for the user's locale, or "–". */
export function entityValue(hass: HomeAssistant, entity: HassEntity | undefined): string {
  if (!isAvailable(entity)) return '–';
  const number = toNumber(entity.state);
  if (number === null) return entity.state;
  const digits = entityDigits(hass, entity.entity_id, entity.state);
  const text = formatNumber(number, hass, { maximumFractionDigits: digits, minimumFractionDigits: digits });
  const unit = entity.attributes.unit_of_measurement;
  return unit ? `${text} ${unit}` : text;
}

/** "open / total" for lifts and runs. */
function openOfTotal(hass: HomeAssistant, entity: HassEntity | undefined): string {
  const total = toNumber(entity?.attributes.total);
  const open = isAvailable(entity) ? toNumber(entity.state) : null;
  return `${open === null ? '–' : formatNumber(open, hass)}${total === null ? '' : ` / ${formatNumber(total, hass)}`}`;
}

/** One value of the resort as the tiles, the badge and the small card show it. */
export function statValue(hass: HomeAssistant, key: StatKey, entity: HassEntity | undefined): string {
  if (key === 'lifts_open' || key === 'runs_open') return openOfTotal(hass, entity);
  if (key === 'snow_quality') return isAvailable(entity) ? snowQualityText(hass, entity.state) : '–';
  return entityValue(hass, entity);
}

/** The day a closed resort opens, while that is still ahead. */
export function seasonOpening({ open, season_opening: opening }: ResortEntities['byKey']): string | undefined {
  const closed = isAvailable(open) && open.state === 'off';
  return closed && isAvailable(opening) && opening.state > localToday() ? opening.state : undefined;
}
