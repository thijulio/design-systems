import { dogNose } from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { mirror, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 18c17 0 26 9 26 24 0 7-1 11-2 18-1 12-10 19-24 19s-23-7-24-19c-1-7-2-11-2-18 0-15 9-24 26-24Z';

export const filaBrasileiro = defineBreed({
  name: 'fila-brasileiro',
  species: 'dog',
  backdrop: '#f6dfa0',
  coats: {
    fawn: ['#d39c60', '#ae7a42', '#3f3430'],
    brindle: ['#7a5b43', '#583f2e', '#2f2725'],
    black: ['#444148', '#302e34', '#26242a'],
  },
  draw: (pen, [a, b, m]) => ({
    body: pen.path('M12 92c0-15 13-23 36-23s36 8 36 23Z', b),
    head:
      pen.path(HEAD, a) +
      pen.path(
        'M48 48c9 0 14 3 16 8 4 9-1 22-16 22S28 65 32 56c2-5 7-8 16-8Z',
        m,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(HEAD) +
      ears(
        pen.path(
          'M32 23C21 20 11 31 9 47c-1.5 12 1 23 6 26 5 2 8-6 9-16 1-9 4-16 9-22 3-4 3-10.5-1-12Z',
          b,
        ),
      ) +
      mirror(pen.stroke('M43 27c-1.5 3-1.5 6-.5 9', b, 2)) +
      eyes(pen, 35, 44.5, { iris: '#b98650', radius: 3.9 }) +
      mirror(pen.stroke('M29 41c3-3 7-3 11 0', b, 2)) +
      mirror(pen.stroke('M48 61v4c0 5-9 7-14 3', '#1b1718', 1.9)) +
      dogNose(pen, '#171314'),
  }),
});

export const FilaBrasileiroIcon = createBreedIcon(
  filaBrasileiro,
  'FilaBrasileiroIcon',
);
