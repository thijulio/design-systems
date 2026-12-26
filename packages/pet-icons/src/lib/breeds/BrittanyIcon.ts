import { INK, WHITE } from '../_art/color';
import { DOG_HEAD_SOFT, dogBody, dogMouth } from '../_art/dog';
import { eyes, spots } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const brittany = defineBreed({
  name: 'brittany',
  species: 'dog',
  backdrop: '#cfe0ea',
  coats: {
    orange: ['#d98a4a', '#ba6c30'],
    liver: ['#7a4d3a', '#5b3728'],
    black: ['#434046', '#2f2d32'],
  },
  draw: (pen, [a, b]) => ({
    body:
      dogBody(pen, '#eee2d0', WHITE) +
      pen.path('M72 92c0-7-2-12-7-14-5 3-6 9-4 14Z', a),
    head:
      pen.path(DOG_HEAD_SOFT, a) +
      pen.path(
        'M48 18c5 0 5.5 7 6 14 .6 7 3 10 7 15 6 7 3 30-13 30S29 54 35 47c4-5 6.4-8 7-15 .5-7 1-14 6-14Z',
        WHITE,
        '',
        NO_OUTLINE,
      ) +
      pen.detail(
        spots(pen, a, [
          [41, 66, 1, 1],
          [44, 70, 1.1, 1.1],
          [56, 67, 1.1, 1.1],
          [53, 71, 0.9, 0.9],
        ]),
      ) +
      pen.rim(DOG_HEAD_SOFT) +
      ears(
        pen.path(
          'M34 20C24 15 14 22 12 34c-1.5 9 0 18 4 24 3-2 5-1 7 1 1-9 4-18 10-26 3-4 5-11 1-13Z',
          b,
        ),
      ) +
      eyes(pen, 35, 44.5, { iris: '#b98246', radius: 4.1 }) +
      dogMouth(pen, true, { nose: a === '#434046' ? INK : '#8a5a48' }),
  }),
});

export const BrittanyIcon = createBreedIcon(brittany, 'BrittanyIcon');
