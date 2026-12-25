import { dimWhite, INK } from './color';
import type { MouthOptions } from './features';
import { KEEP_INK, NO_OUTLINE, type Pen } from './pen';
import { mirror } from './shapes';

export const DOG_HEAD_SOFT =
  'M48 18c15 0 25 10 25 25 0 8-3.5 13.5-7 18.5C61.5 71 56 77 48 77s-13.5-6-18-15.5c-3.5-5-7-10.5-7-18.5 0-15 10-25 25-25Z';
export const DOG_HEAD_FOX =
  'M48 23c17 0 29 9.5 29 24 0 8-4.5 13-9.5 17C62 72 56 77 48 77s-14-5-19.5-13C23.5 60 19 55 19 47c0-14.5 12-24 29-24Z';
export const DOG_EAR_DROP =
  'M32 20.5C21 17 12 27 11 44c-.7 13 3 22.5 9.5 22.5 7.5 0 9-10.5 9-21 0-8 2.5-13.5 7-19 1.7-2.3-1.5-5-4.5-6Z';
export const DOG_EAR_UP =
  'M20 44C16 32 15.5 18 18 8.5c.7-2.7 3.8-3.3 5.7-1.3C31 14.5 37 22 40.5 30Z';
export const DOG_EAR_UP_INNER =
  'M22.5 33c-1.5-7-1.7-13-.8-18.5C27 20 31 25.5 34 31Z';

/** A raised ear whose tip folds over. */
export const foldedEar = (pen: Pen, fur: string): string =>
  pen.path(
    'M40 26C35.5 17 25 11 18 14.5 11.5 18 10 29 12.5 40c.5 2 2.6 2.5 4 1.1C22.5 35 32 32.5 40 26Z',
    fur,
  );

export const dogBody = (pen: Pen, fur: string, chest?: string): string =>
  pen.path('M19 92c0-14 11-23 29-23s29 9 29 23Z', fur) +
  (chest
    ? pen.path(
        'M34 92c1-12 5-20 14-20s13 8 14 20Z',
        dimWhite(chest),
        '',
        NO_OUTLINE,
      )
    : '');

export const brows = (pen: Pen, color: string): string =>
  mirror(pen.stroke('M31.5 35.5c1.7-1.5 4-1.9 6-1', color, 2.2));

export const dogNose = (pen: Pen, color = INK): string =>
  pen.path(
    'M40.5 54.2c0-3 3.2-4.4 7.5-4.4s7.5 1.4 7.5 4.4c0 3.8-4.6 7.2-7.5 7.2s-7.5-3.4-7.5-7.2Z',
    color,
    '',
    KEEP_INK,
  ) +
  pen.ellipse(
    45,
    52.6,
    2.4,
    1.2,
    '#fff',
    pen.variant === 'color' ? 'opacity=".45"' : 'opacity=".7"',
    { hole: true },
  );

const tongue = (pen: Pen): string => {
  const shape =
    pen.variant === 'line'
      ? pen.path(
          'M43.4 67.3c2.4 0 4.6-.9 4.6-2.8 0 1.9 2.2 2.8 4.6 2.8v2.7c0 2.6-2 4.3-4.6 4.3s-4.6-1.7-4.6-4.3Z',
          '#6a6a6a',
          '',
          { outline: 0.75 },
        )
      : pen.path('M43 66.5h10v5.5c0 3-2.2 5-5 5s-5-2-5-5Z', '#ec7f7c');
  return `<g data-part="tongue">${shape}</g>`;
};

export const dogMouth = (
  pen: Pen,
  tongueOut: boolean,
  { nose, line = INK }: MouthOptions = {},
): string =>
  (tongueOut ? tongue(pen) : '') +
  mirror(pen.stroke('M48 61v3.5c0 3.6-7 4.4-9.5.8', line, 1.9)) +
  dogNose(pen, nose);
