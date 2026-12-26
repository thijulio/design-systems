import { INK, WHITE } from '../_art/color';
import { dogBody, dogNose } from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { shiftY, mirror, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 23c19 0 29 9 29 24 0 7-2 11-4 16-3 8-12 13-25 13s-22-5-25-13c-2-5-4-9-4-16 0-15 10-24 29-24Z';

export const bostonTerrier = defineBreed({
  name: 'boston-terrier',
  species: 'dog',
  backdrop: '#f4c9bd',
  coats: {
    black: ['#3f3c42', '#2b292e'],
    brindle: ['#5e4a3e', '#43342c'],
    chocolate: ['#7a4e38', '#5c3827'],
  },
  draw: (pen, [a, b]) => ({
    body: dogBody(pen, b, WHITE),
    head:
      ears(
        pen.path(
          'M23 41c-6-10-8-21-5.5-30 .7-2.5 3.5-3 5.5-1.3C31 16 37 21 40 28Z',
          b,
        ) + pen.path('M24 33c-3-6-4-12-3.3-17.5C26 19 30 23 33 28Z', '#e5b09f'),
      ) +
      pen.path(HEAD, a) +
      pen.path(
        'M48 23c3 0 3.5 6 4 11 .5 5 3 8 7 11 8 4 11 8 9 15-2 8-10 13-20 13s-18-5-20-13c-2-7 1-11 9-15 4-3 6.5-6 7-11 .5-5 1-11 4-11Z',
        WHITE,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(HEAD) +
      eyes(pen, 32, 45, { iris: '#7b5133', radius: 5.2, slit: 0.8 }) +
      mirror(pen.stroke('M48 57v4c0 4-9 6-14 2', INK, 1.9)) +
      shiftY(-3, dogNose(pen)),
  }),
});

export const BostonTerrierIcon = createBreedIcon(
  bostonTerrier,
  'BostonTerrierIcon',
);
