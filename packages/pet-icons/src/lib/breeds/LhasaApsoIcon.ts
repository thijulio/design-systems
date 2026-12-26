import { dogMouth } from '../_art/dog';
import { eyes, irisOn } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { mirror, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const lhasaApso = defineBreed({
  name: 'lhasa-apso',
  species: 'dog',
  backdrop: '#f4c9bd',
  coats: {
    golden: ['#e2b36f', '#c6924b', '#f6dcae'],
    white: ['#fffaf0', '#e6dac6', '#ffffff'],
    gray: ['#a4a7ab', '#82868b', '#d6d8da'],
    black: ['#4b484e', '#353238', '#7a767d'],
  },
  draw: (pen, [a, b, c]) => ({
    body: pen.path('M14 92c0-16 12-24 34-24s34 8 34 24Z', b),
    head:
      pen.path(
        'M48 18c15 0 25 9 27 24l5 40-8-4-5 6-6-5-13 4-13-4-6 5-5-6-8 4 5-40c2-15 12-24 27-24Z',
        a,
      ) +
      ears(
        pen.path(
          'M31 24C20 25 13 37 11 53l-3 23 6-2 3 6 5-5 5 3c2-14 3-28 7-40 2-6 2-14-3-14Z',
          b,
        ),
      ) +
      pen.path(
        'M48 50c9 0 16 4 18 12l3 19-7-3-6 6-8-4-8 4-6-6-7 3 3-19c2-8 9-12 18-12Z',
        c,
        '',
        NO_OUTLINE,
      ) +
      mirror(
        pen.path('M47 22c-9 3-15 10-17 21 6-1 13 0 17 5Z', c, '', NO_OUTLINE) +
          pen.detail(pen.stroke('M42 28c-4 4-7 8-8.5 13', b, 1.4)),
      ) +
      eyes(pen, 36.5, 47.5, { radius: 3.9, ...irisOn(c) }) +
      dogMouth(pen, false),
  }),
});

export const LhasaApsoIcon = createBreedIcon(lhasaApso, 'LhasaApsoIcon');
