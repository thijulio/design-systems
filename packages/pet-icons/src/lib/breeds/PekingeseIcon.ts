import { dogNose } from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { shiftY, mirror, ears, scallop } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 22c21 0 32 10 32 25 0 8-3 14-7 19l-5-1-2 6-6-2-5 6-7-3-7 3-5-6-6 2-2-6-5 1c-4-5-7-11-7-19 0-15 11-25 32-25Z';

export const pekingese = defineBreed({
  name: 'pekingese',
  species: 'dog',
  backdrop: '#f4c9bd',
  coats: {
    fawn: ['#ddab6d', '#bf894b', '#3a302d'],
    red: ['#c47a44', '#a25d2d', '#352b29'],
    cream: ['#f5e2bf', '#dfc594', '#c9ad83'],
    black: ['#48454b', '#343137', '#29272b'],
    white: ['#fffbf3', '#e8decf', '#efe4d4'],
  },
  draw: (pen, [a, b, m]) => ({
    body: pen.path(scallop(48, 90, 36, 18, 15), b),
    head:
      pen.path(HEAD, a) +
      ears(
        pen.path(
          'M27 27C15 27 7 40 5 56c-1 10 0 18 3 24l5-4 4 5 4-6 5 3c1-12 1-26 5-37 2-6 1-14-4-14Z',
          b,
        ),
      ) +
      pen.path(
        'M48 37c9 0 15 2 19 7 4 6 1 12-4 16-4 4-9 6-15 6s-11-2-15-6c-5-4-8-10-4-16 4-5 10-7 19-7Z',
        m,
        '',
        NO_OUTLINE,
      ) +
      eyes(pen, 33, 47, { iris: '#a8744a', radius: 5.6, slit: 0.78 }) +
      mirror(pen.stroke('M48 55v3c0 4-8 5-12 2', '#1b1718', 1.9)) +
      shiftY(-6, dogNose(pen, '#171314')),
  }),
});

export const PekingeseIcon = createBreedIcon(pekingese, 'PekingeseIcon');
