// How the app colours and fills a capsule, copied from Cypher Box's src/components/VaultCapsules/index.tsx so the
// site's drawings match the app. Amounts are in sats.

export interface CapsuleBand {
  key: 'white' | 'orange' | 'green' | 'pink' | 'blue' | 'red';
  /** The colours at the left and right ends of the app's capsule image. */
  from: string;
  to: string;
}

const BANDS: Record<CapsuleBand['key'], CapsuleBand> = {
  white: { key: 'white', from: '#FFFFFF', to: '#FFFFFF' },
  orange: { key: 'orange', from: '#FE8617', to: '#FF5302' },
  green: { key: 'green', from: '#00FF1A', to: '#B4E002' },
  pink: { key: 'pink', from: '#BF0FC2', to: '#F90C81' },
  blue: { key: 'blue', from: '#1693ED', to: '#E96CB9' },
  red: { key: 'red', from: '#FF016E', to: '#FF101A' },
};

// The app's own ranges table: the colour picks the row, and the share of the way from min to max picks how many of
// the ten segments are filled. Red (11 BTC and more) has no row, so it shows one segment, as in the app.
const RANGES: Partial<Record<CapsuleBand['key'], { min: number; max: number }>> = {
  blue: { min: 100_000_000, max: 1_100_000_000 },
  pink: { min: 10_000_000, max: 110_000_000 },
  green: { min: 1_000_000, max: 11_000_000 },
  orange: { min: 100_000, max: 1_100_000 },
  white: { min: 0, max: 100_000 },
};

export function capsuleBand(sats: number): CapsuleBand {
  if (sats >= 1_100_000_000) return BANDS.red;
  if (sats >= 110_000_000) return BANDS.blue;
  if (sats >= 11_000_000) return BANDS.pink;
  if (sats >= 1_100_000) return BANDS.green;
  if (sats >= 100_000) return BANDS.orange;
  return BANDS.white;
}

/** The band and the number of filled segments (1 to 10) the app shows for this amount. */
export function capsuleLook(sats: number): { band: CapsuleBand; filled: number } {
  const band = capsuleBand(sats);
  const range = RANGES[band.key];
  // Just past a colour change the app shows one segment, as its mask choice does.
  const justIn =
    (sats >= 1_100_000 && sats < 2_000_000) ||
    (sats >= 11_000_000 && sats < 20_000_000) ||
    (sats >= 110_000_000 && sats < 200_000_000);
  if (!range || justIn) return { band, filled: 1 };
  const share = (sats - range.min) / (range.max - range.min);
  const filled = share >= 0.1 && share < 1 ? Math.floor(share * 10) + 1 : 1;
  return { band, filled: Math.min(filled, 10) };
}

/** The size bands for the legends, smallest first. Red (11 BTC and up) is left out: the site shows the five bands most people meet. */
export const CAPSULE_LEGEND: { band: CapsuleBand; sample: number }[] = [
  { band: BANDS.white, sample: 55_000 },
  { band: BANDS.orange, sample: 640_000 },
  { band: BANDS.green, sample: 6_500_000 },
  { band: BANDS.pink, sample: 65_000_000 },
  { band: BANDS.blue, sample: 650_000_000 },
];
