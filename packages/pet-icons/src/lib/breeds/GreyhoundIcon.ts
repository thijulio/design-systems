import { INK, dimWhite } from '../_art/color';
import { dogNose } from '../_art/dog';
import { eyes, irisOn } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { shiftY, mirror, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 20c11 0 18 8 18 20 0 8-3 13-6 20-3 9-5 19-12 19s-9-10-12-19c-3-7-6-12-6-20 0-12 7-20 18-20Z';

export const greyhound = defineBreed({
  name: 'greyhound',
  species: 'dog',
  backdrop: '#f4c9bd',
  coats: {
    fawn: ['#dcb27d', '#bd9058', '#f6e4c8'],
    black: ['#45434a', '#313036', '#6c6a72'],
    blue: ['#8f98a4', '#727b87', '#c4cad1'],
    brindle: ['#8b6b50', '#684d38', '#c9a884'],
    red: ['#c07a46', '#9d5d2f', '#efcfa8'],
    white: ['#fdf7ec', '#e4d9c8', '#ffffff'],
  },
  draw: (pen, [a, b, c]) => ({
    body:
      pen.path('M25 92c0-14 8-24 23-24s23 10 23 24Z', b) +
      pen.path(
        'M38 92c1-11 4-18 10-18s9 7 10 18Z',
        dimWhite(c),
        '',
        NO_OUTLINE,
      ),
    head:
      ears(
        pen.path(
          'M35 27C28 17 17 15 13 20c-2.5 4 0 9 4 12-1 3 0 5 3 5.5C26 38 32 35 36 32c2-1.5 1-3.5-1-5Z',
          b,
        ),
      ) +
      pen.path(HEAD, a) +
      pen.path(
        'M48 40c3 0 4 6 6 12 3 8 1 26-6 26s-9-18-6-26c2-6 3-12 6-12Z',
        c,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(HEAD) +
      eyes(pen, 37, 43, { radius: 4, ...irisOn(a) }) +
      shiftY(
        4,
        mirror(pen.stroke('M48 61v3c0 3-4.5 3.8-7 1', INK, 1.8)) + dogNose(pen),
      ),
  }),
});

export const GreyhoundIcon = createBreedIcon(greyhound, 'GreyhoundIcon');
