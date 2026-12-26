import { INK } from '../_art/color';
import { dogNose } from '../_art/dog';
import { eyes, irisOn } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { mirror, ears, scallop } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const chowChow = defineBreed({
  name: 'chow-chow',
  species: 'dog',
  backdrop: '#f6dfa0',
  coats: {
    red: ['#c9793f', '#a85c29', '#e6a56a'],
    cream: ['#f3deb8', '#dcbe8c', '#fdf0d6'],
    black: ['#46434a', '#323036', '#615e66'],
    blue: ['#8e97a3', '#717a86', '#a9b1bb'],
  },
  draw: (pen, [a, b, c]) => ({
    body: pen.path(scallop(48, 89, 37, 18, 13), b),
    head:
      pen.path(scallop(48, 47, 38, 33, 17), b) +
      ears(
        pen.path('M22 33c-3-6-2-13 2-16 5-2.5 12 1 15 8Z', a) +
          pen.path('M26 28c-1-3 0-6 2-7 2.5-.5 5 1.5 6 4Z', '#d99a83'),
      ) +
      pen.path(
        'M48 25c16 0 26 9 26 23 0 15-10 28-26 28S22 63 22 48c0-14 10-23 26-23Z',
        a,
      ) +
      pen.path(
        'M48 49c10 0 17 4 17 12s-7 14-17 14-17-6-17-14 7-12 17-12Z',
        c,
        '',
        NO_OUTLINE,
      ) +
      eyes(pen, 36, 44, { radius: 3.3, ...irisOn(a) }) +
      mirror(pen.stroke('M31 38.5c3-2 6-2 8.5 0', b, 2)) +
      pen.path('M43 66h10v5c0 3-2.2 5-5 5s-5-2-5-5Z', '#6d6a93') +
      mirror(pen.stroke('M48 61v4c0 3.6-7 4.4-10 .8', INK, 1.9)) +
      dogNose(pen),
  }),
});

export const ChowChowIcon = createBreedIcon(chowChow, 'ChowChowIcon');
