import { DOG_EAR_DROP, DOG_HEAD_SOFT, dogBody, dogMouth } from '../_art/dog';
import { INK } from '../_art/color';
import { NO_OUTLINE } from '../_art/pen';
import { ears } from '../_art/shapes';
import { eye, spots } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const dalmatian = defineBreed({
  name: 'dalmatian',
  species: 'dog',
  backdrop: '#f3c3b6',
  coats: { black: ['#33343a'], liver: ['#7c4f38'] },
  draw: (pen, [a]) => ({
    body:
      dogBody(pen, '#efeae0') +
      spots(pen, a, [
        [31, 85, 4, 3],
        [62, 81, 3, 2.5],
        [48, 87, 3.2, 2.4],
      ]),
    head:
      pen.path(DOG_HEAD_SOFT, '#fffdf8') +
      pen.ellipse(60.5, 42.5, 8.5, 9.5, a, '', NO_OUTLINE) +
      ears(
        pen.path(DOG_EAR_DROP, '#f4efe6') +
          pen.clip(
            DOG_EAR_DROP,
            spots(pen, a, [
              [14, 30, 6, 7],
              [25, 24, 5, 4],
              [23, 40, 4, 4.5],
              [14, 48, 4, 5],
              [22, 58, 5, 5],
            ]),
          ),
        pen.path(DOG_EAR_DROP, a),
      ) +
      spots(pen, a, [
        [44, 25, 3.6, 2.7],
        [53, 30, 2, 1.7],
        [36, 32, 2, 1.7],
        [33, 55, 1.9, 1.6],
        [60.5, 62, 2.1, 1.8],
      ]) +
      eye(pen, 36, 43.5, {}) +
      eye(pen, 60, 43.5, {
        iris: a === '#33343a' ? '#6b5140' : '#d9a566',
        radius: 3.7,
      }) +
      dogMouth(pen, false, { nose: a === '#33343a' ? INK : '#5d3a28' }),
  }),
});

export const DalmatianIcon = createBreedIcon(dalmatian, 'DalmatianIcon');
