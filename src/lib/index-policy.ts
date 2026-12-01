import type { ConversionPair } from './conversions';

const INDEXED_UNITS_BY_CATEGORY: Record<string, Set<string>> = {
  length: new Set(['cm', 'm', 'km', 'inch', 'foot', 'mile']),
  weight: new Set(['g', 'kg', 'oz', 'lb', 'ton']),
  temperature: new Set(['celsius', 'fahrenheit', 'kelvin']),
  area: new Set(['sqm', 'sqft', 'acre', 'hectare', 'sqkm']),
  volume: new Set(['ml', 'l', 'cup', 'fl_oz', 'pint', 'quart', 'gallon']),
  speed: new Set(['mps', 'kmh', 'mph', 'knot']),
  data: new Set(['bit', 'byte', 'kb', 'mb', 'gb', 'tb']),
  time: new Set(['second', 'minute', 'hour', 'day', 'week', 'month', 'year']),
  currency: new Set(['usd', 'eur', 'gbp', 'jpy', 'cny']),
  pressure: new Set(['pa', 'kpa', 'bar', 'psi', 'atm']),
  energy: new Set(['j', 'kj', 'cal', 'kcal', 'kwh', 'btu']),
  power: new Set(['w', 'kw', 'mw', 'hp']),
  angle: new Set(['deg', 'rad', 'grad']),
  frequency: new Set(['hz', 'khz', 'mhz', 'ghz']),
  fuel: new Set(['kmpl', 'l100km', 'mpg_us', 'mpg_uk']),
  force: new Set(['n', 'kn', 'lbf', 'kgf']),
  torque: new Set(['nm', 'ftlb', 'inlb', 'kgfm']),
  density: new Set(['kgm3', 'gcm3', 'gml', 'lbft3']),
};

export function isIndexablePair(pair: ConversionPair): boolean {
  const indexedUnits = INDEXED_UNITS_BY_CATEGORY[pair.categoryKey];
  if (!indexedUnits) return false;

  return indexedUnits.has(pair.from.key) && indexedUnits.has(pair.to.key);
}
