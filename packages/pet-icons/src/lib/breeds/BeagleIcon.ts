import { DOG_EAR_DROP, DOG_HEAD_SOFT, dogBody, dogMouth } from '../_art/dog';
import { WHITE } from '../_art/color';
import { ears, mirror } from '../_art/shapes';
import { eyes } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const beagle = defineBreed({
  name: 'beagle',
  species: 'dog',
  backdrop: '#d8e4cf',
  coats: {
    tricolor: ['#d9924f', '#8a5030', WHITE, '#5a3a2b'],
    lemon: ['#efc986', '#dba75c', WHITE, '#dba75c'],
    red: ['#cf8048', '#b3632f', WHITE, '#b3632f'],
  },
  draw: (pen, [a, b, w, s]) => ({
    body: dogBody(pen, s, '#eee2d0'),
    head:
      pen.path(DOG_HEAD_SOFT, a) +
      pen.path(
        'M48 18c2.2 0 3.2 4 3.6 9 .6 9 2.4 16.5 7.4 23 6.5 9 1 27-11 27S30.5 59 37 50c5-6.5 6.8-14 7.4-23 .4-5 1.4-9 3.6-9Z',
        w,
      ) +
      ears(pen.path(DOG_EAR_DROP, b)) +
      eyes(pen, 36.5, 43) +
      pen.detail(
        mirror(pen.stroke('M31 35.5c1.5-1.4 3.6-1.9 5.6-1.2', b, 2.2)),
      ) +
      dogMouth(pen, false),
  }),
});

export const BeagleIcon = createBreedIcon(beagle, 'BeagleIcon');
