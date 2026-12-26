import { INK } from '../_art/color';
import { dogNose } from '../_art/dog';
import { eyes, irisOn } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { mirror, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 20c19 0 30 9 30 24 0 7-2 10-1 16 1 11-11 19-29 19s-30-8-29-19c1-6-1-9-1-16 0-15 11-24 30-24Z';

export const sharPei = defineBreed({
  name: 'shar-pei',
  species: 'dog',
  backdrop: '#cfe0ea',
  coats: {
    fawn: ['#dcae76', '#bb8a51', '#e9c594'],
    red: ['#c07c49', '#9c5e31', '#d79a6a'],
    cream: ['#f2dcb6', '#d8ba88', '#fbecd0'],
    black: ['#4a474d', '#35333a', '#64616a'],
    chocolate: ['#80573f', '#60402d', '#9b715a'],
    blue: ['#8c95a1', '#6d7682', '#a7aeb8'],
  },
  draw: (pen, [a, b, c]) => ({
    body:
      pen.path('M13 92c0-15 13-23 35-23s35 8 35 23Z', b) +
      mirror(pen.stroke('M24 80c7 4 15 5 24 5', a, 2.2)),
    head:
      pen.path(HEAD, a) +
      pen.path(
        'M48 47c10 0 17 3 20 9 4 9-2 22-20 22S24 65 28 56c3-6 10-9 20-9Z',
        c,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(HEAD) +
      ears(
        pen.path(
          'M29 25C24 20 17 21 15.5 26c-1 4 .5 8 3.5 11 4-2 8-5 11-8 1.5-1.5.5-3-1-4Z',
          b,
        ),
      ) +
      mirror(
        pen.stroke(
          'M48 26c-4 0-7 1-10 3M48 32c-5 0-9 2-12 4M29 37c3-2 7-2 11 1M25 47c2 4 6 6 11 6',
          b,
          2,
        ),
      ) +
      eyes(pen, 34.5, 45, { radius: 3.2, ...irisOn(a) }) +
      mirror(pen.stroke('M48 60v4c0 5-10 7-17 3', INK, 1.9)) +
      dogNose(pen, '#2d282b'),
  }),
});

export const SharPeiIcon = createBreedIcon(sharPei, 'SharPeiIcon');
