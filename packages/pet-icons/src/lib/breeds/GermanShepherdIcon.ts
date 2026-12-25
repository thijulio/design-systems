import { NO_OUTLINE } from '../_art/pen';
import { dogMouth } from '../_art/dog';
import { ears, shiftY } from '../_art/shapes';
import { eyes } from '../_art/features';
import { luminance } from '../_art/color';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const germanShepherd = defineBreed({
  name: 'german-shepherd',
  species: 'dog',
  backdrop: '#e3e6c8',
  coats: {
    'black-saddle': ['#d59a58', '#3f342e', '#4a3d36'],
    black: ['#4a474a', '#312f32', '#3b383b'],
    white: ['#f8f2e6', '#e2d6c0', '#fffcf5'],
  },
  draw: (pen, [a, b, m]) => ({
    body:
      pen.path('M15 92c0-15 13-24 33-24s33 9 33 24Z', b) +
      pen.path('M30 92c1-13 7-19 18-19s17 6 18 19Z', a, '', NO_OUTLINE),
    head:
      ears(
        pen.path(
          'M21 45C15 32 14 15 18 5.5c1-2.6 4-3 5.8-1C32 13 38 22 41 31Z',
          b,
        ) +
          pen.path(
            'M22.5 34c-2-8.5-2-15.5-.7-21.5C28 19 32.5 25.5 35 32Z',
            '#d9a184',
          ),
      ) +
      pen.path(
        'M48 22c16 0 27 9 27 23 0 8-4 12.5-8.5 17C61.5 72 56 78 48 78s-13.5-6-18.5-16C25 57.5 21 53 21 45c0-14 11-23 27-23Z',
        a,
      ) +
      pen.path(
        'M48 22c9 0 16 2.7 20.5 7.5C62 31 56 35 53 43c-1.5 4-8.5 4-10 0-3-8-9-12-15.5-13.5C32 24.7 39 22 48 22Z',
        b,
      ) +
      pen.path(
        'M48 41c6 0 8 6 10.5 11.5C62.5 62 57 78 48 78s-14.5-16-10.5-25.5C40 47 42 41 48 41Z',
        m,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(
        'M48 22c16 0 27 9 27 23 0 8-4 12.5-8.5 17C61.5 72 56 78 48 78s-13.5-6-18.5-16C25 57.5 21 53 21 45c0-14 11-23 27-23Z',
      ) +
      eyes(
        pen,
        35,
        45.5,
        luminance(a) < 0.32 ? { iris: '#b5783f', slit: 0.74 } : {},
      ) +
      shiftY(1, dogMouth(pen, true, { nose: '#191412', line: '#191412' })),
  }),
});

export const GermanShepherdIcon = createBreedIcon(
  germanShepherd,
  'GermanShepherdIcon',
);
