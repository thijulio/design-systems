import { catMouth } from '../_art/cat';
import { eyes } from '../_art/features';
import { shiftY, mirror, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 27c17 0 26 8 26 21 0 9-7 12-11 18-3 7-8 11-15 11s-12-4-15-11c-4-6-11-9-11-18 0-13 9-21 26-21Z';

export const devonRex = defineBreed({
  name: 'devon-rex',
  species: 'cat',
  backdrop: '#cfe0ea',
  coats: {
    gray: ['#a3a9b1', '#868d96', '#c3c8ce'],
    black: ['#49464d', '#353339', '#66636b'],
    white: ['#fffcf5', '#e6dccd', '#ffffff'],
    red: ['#e39b61', '#c67d42', '#f6cfa6'],
    cream: ['#f3dcb7', '#dcbd8c', '#fdefd8'],
    chocolate: ['#84604c', '#644636', '#a3806c'],
  },
  draw: (pen, [a, b, m]) => ({
    body:
      pen.path('M24 92c0-14 9-24 24-24s24 10 24 24Z', b) +
      mirror(pen.stroke('M33 84c3-2 5 2 8 0s4-2 7 0', a, 1.8)),
    head:
      ears(
        pen.path('M25 57C12 53 3 40 2 25c-.2-2.6 2.5-3.8 4.6-2.5L40 35Z', b) +
          pen.path('M23 50C14 46 8 37 6.5 28L31 37Z', '#efb3a4'),
      ) +
      pen.path(HEAD, a) +
      mirror(
        pen.stroke(
          'M36 32c2-2 4 1 6-1s3-1 6 0M33 38c2-2 4 1 6-1s5-1 9 0',
          b,
          1.8,
        ),
      ) +
      eyes(pen, 35, 50, { iris: '#c9c257', radius: 6, slit: 0.55 }) +
      shiftY(3, catMouth(pen, { muzzle: m })),
  }),
});

export const DevonRexIcon = createBreedIcon(devonRex, 'DevonRexIcon');
