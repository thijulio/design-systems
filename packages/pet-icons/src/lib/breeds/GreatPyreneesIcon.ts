import { dogMouth } from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { mirror, ears, scallop } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 18c18 0 28 9 28 25 0 6 2 9 1 14l-4 1 1 6-5 0-1 6-5-1c-4 6-9 9-15 9s-11-3-15-9l-5 1-1-6-5 0 1-6-4-1c-1-5 1-8 1-14 0-16 10-25 28-25Z';

export const greatPyrenees = defineBreed({
  name: 'great-pyrenees',
  species: 'dog',
  backdrop: '#f6dfa0',
  coats: { white: ['#fffcf5', '#e8decd', '#ffffff', '#dfc49b'] },
  draw: (pen, [a, b, w, p]) => ({
    body: pen.path(scallop(48, 90, 37, 20, 15), b),
    head:
      pen.path(HEAD, a) +
      mirror(
        pen.path(
          'M21 42c4-6 13-7 18-2 1 6-3 12-9 13-5 0-9-5-9-11Z',
          p,
          'opacity=".45"',
          NO_OUTLINE,
        ),
      ) +
      pen.path(
        'M48 48c8 0 14 3 15 10 1 10-6 19-15 19s-16-9-15-19c1-7 7-10 15-10Z',
        w,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(HEAD) +
      ears(
        pen.path(
          'M31 23C21 20 13 28 11 40c-1 8 1 15 4 19l3-3 3 3c2-9 5-17 11-24 4-4 3-10.5-1-12Z',
          p,
        ),
      ) +
      eyes(pen, 35, 45, { radius: 4 }) +
      dogMouth(pen, true),
  }),
});

export const GreatPyreneesIcon = createBreedIcon(
  greatPyrenees,
  'GreatPyreneesIcon',
);
