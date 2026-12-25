import { dimWhite, INK, PINK } from './color';
import type { MouthOptions } from './features';
import { FLAT, KEEP_INK, NO_OUTLINE, type Pen } from './pen';
import { mirror } from './shapes';

export const CAT_HEAD =
  'M48 25c18 0 30 10.5 30 26 0 14.5-12.5 23-30 23S18 65.5 18 51c0-15.5 12-26 30-26Z';
export const CAT_EAR =
  'M20.5 46C19 35 19.5 23 21.5 14.5c.6-2.5 3.3-3.3 5.2-1.6L45 28Z';
export const CAT_EAR_INNER = 'M25.5 36c-.4-6 0-11.5 1-16.5L37.5 29.5Z';

export const catBody = (pen: Pen, fur: string, chest?: string): string =>
  pen.path('M17 92c0-16 12-24 31-24s31 8 31 24Z', fur) +
  (chest
    ? pen.path(
        'M36 92c0-12 4-20 12-20s12 8 12 20Z',
        dimWhite(chest),
        '',
        NO_OUTLINE,
      )
    : '');

export const catMouth = (
  pen: Pen,
  { muzzle, nose = PINK, line = INK }: MouthOptions & { muzzle?: string } = {},
): string =>
  (muzzle
    ? mirror(pen.ellipse(41.8, 60.5, 8.4, 6.8, muzzle, '', NO_OUTLINE)) +
      pen.ellipse(48, 66, 6, 4.5, muzzle, '', NO_OUTLINE)
    : '') +
  pen.path(
    'M44.8 54.5h6.4c1.3 0 1.9 1.5 1 2.4l-2.9 2.7c-.7.7-1.9.7-2.6 0l-2.9-2.7c-.9-.9-.3-2.4 1-2.4Z',
    nose,
    '',
    pen.variant === 'line' ? KEEP_INK : {},
  ) +
  mirror(pen.stroke('M48 60v1.8c0 2.7-4.5 3.4-6.3 1', line, 1.7));

export const whiskers = (pen: Pen, color: string): string => {
  const stroke = pen.variant === 'color' ? color : '#777777';
  return mirror(
    pen.stroke('M26 58.5 12.5 56.5', stroke, 1.2) +
      pen.stroke('M26 62 14 64.5', stroke, 1.2),
  );
};

export const tabbyStripes = (pen: Pen, color: string): string =>
  pen.path('M46 25h4l-1 11.3c-.1 1.3-1.9 1.3-2 0Z', color, '', FLAT) +
  mirror(
    pen.path(
      'M36.5 26.2l4-1.3 1.7 10.3c.2 1.3-1.5 1.7-2 .5Z',
      color,
      '',
      FLAT,
    ) +
      pen.path('M17 47l10.5 2.8c1.2.3 1 2-.2 2L17 52Z', color, '', FLAT) +
      pen.path('M18 57l9.3-.6c1.2-.1 1.5 1.5.3 1.9L19 61.5Z', color, '', FLAT),
  );
