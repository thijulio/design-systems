import { NO_OUTLINE } from '../_art/pen';
import { dimWhite } from '../_art/color';
import { dogMouth } from '../_art/dog';
import { ears, scallop, shiftY } from '../_art/shapes';
import { eyes, irisOn } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const poodle = defineBreed({
  name: 'poodle',
  species: 'dog',
  backdrop: '#d9d3ea',
  coats: {
    apricot: ['#e7ae7e', '#cd8c59', '#f5cfab'],
    white: ['#fffaf0', '#e9dfcd', '#fffdf8'],
    black: ['#4d4a50', '#38363b', '#625f66'],
    chocolate: ['#7f563f', '#603d2b', '#98705a'],
    cream: ['#f7e3c0', '#e0c292', '#fdf1da'],
    gray: ['#9aa1a9', '#7b838c', '#b5bbc2'],
    red: ['#c9733f', '#a85a2c', '#dc9468'],
  },
  draw: (pen, [a, b, c]) => ({
    body:
      pen.path(scallop(48, 92, 32, 21, 18), dimWhite(b, 0.87)) +
      pen.path(scallop(48, 96, 19, 20, 12), dimWhite(a), '', NO_OUTLINE),
    head:
      ears(pen.path(scallop(20.5, 50, 10.5, 17, 11), b)) +
      pen.path(
        'M48 28c13 0 21 8 21 20 0 7-4 11-6.5 17C60 73 55 78 48 78s-12-5-14.5-13C31 59 27 55 27 48c0-12 8-20 21-20Z',
        a,
      ) +
      pen.path(
        'M48 48c8 0 12 6 12 14 0 9-5 15.5-12 15.5S36 71 36 62c0-8 4-14 12-14Z',
        c,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(
        'M48 28c13 0 21 8 21 20 0 7-4 11-6.5 17C60 73 55 78 48 78s-12-5-14.5-13C31 59 27 55 27 48c0-12 8-20 21-20Z',
      ) +
      pen.path(scallop(48, 23, 21, 14, 13), dimWhite(a)) +
      pen.stroke(
        'M37 24a5.5 5.5 0 0 1 9-3M50 19a5.5 5.5 0 0 1 9 3.5M43 30a5 5 0 0 1 8-1',
        b,
        1.7,
        'opacity=".75"',
      ) +
      eyes(pen, 36.5, 45.5, irisOn(a)) +
      shiftY(1, dogMouth(pen, false)),
  }),
});

export const PoodleIcon = createBreedIcon(poodle, 'PoodleIcon');
