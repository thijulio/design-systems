export const INK = '#2b2320';
export const PINK = '#ee9d92';
export const WHITE = '#fffaf1';

const channels = (hex: string): [number, number, number] => {
  const full =
    hex.length === 4
      ? [...hex.slice(1)].map((c) => c + c).join('')
      : hex.slice(1, 7);
  const n = parseInt(full, 16);
  return [n >> 16, (n >> 8) & 255, n & 255];
};

/** Perceived lightness, 0 (black) to 1 (white). */
export const luminance = (hex: string): number => {
  const [r, g, b] = channels(hex);
  return (0.3 * r + 0.59 * g + 0.11 * b) / 255;
};

const gray = (value: number): string => {
  const channel = Math.round(255 * value)
    .toString(16)
    .padStart(2, '0');
  return `#${channel}${channel}${channel}`;
};

/*
 * The one-colour variants are drawn as a mask over currentColor: white keeps
 * the ink, black lets the page show through.
 */

/** Mask value for the `tone` variant: darker fur keeps more ink. */
export const toneMask = (hex: string): string =>
  gray(Math.min(1, 0.18 + (1 - luminance(hex)) * 0.95));

/** Mask value for a filled area of the `line` variant: only dark fur tints. */
export const lineMask = (hex: string): string => {
  const l = luminance(hex);
  return gray(l < 0.3 ? 0.42 : l < 0.45 ? 0.28 : l < 0.6 ? 0.15 : 0);
};

/** Darkens near-white fur a step, so its cut-out edge shows on a light page. */
export const dimWhite = (hex: string, limit = 0.94): string =>
  luminance(hex) <= limit
    ? hex
    : `#${channels(hex)
        .map((channel, i) =>
          Math.round(channel * [0.945, 0.91, 0.85][i])
            .toString(16)
            .padStart(2, '0'),
        )
        .join('')}`;
