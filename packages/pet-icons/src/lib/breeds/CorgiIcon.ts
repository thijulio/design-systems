import {
  DOG_EAR_UP,
  DOG_EAR_UP_INNER,
  DOG_HEAD_FOX,
  dogMouth,
} from '../_art/dog';
import { NO_OUTLINE } from '../_art/pen';
import { WHITE } from '../_art/color';
import { ears, mirror } from '../_art/shapes';
import { eyes, irisOn } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const corgi = defineBreed({
  name: 'corgi',
  species: 'dog',
  backdrop: '#cfe3e0',
  coats: {
    red: ['#ee9f58', '#e08a43'],
    tricolor: ['#4b423e', '#37302d'],
    sand: ['#e9bf83', '#d5a563'],
  },
  draw: (pen, [a, b]) => ({
    body:
      pen.path('M18 92c0-14 12-23 30-23s30 9 30 23Z', b) +
      pen.path('M28 92c1-13 8-20 20-20s19 7 20 20Z', '#f0e4d3', '', NO_OUTLINE),
    head:
      ears(pen.path(DOG_EAR_UP, b) + pen.path(DOG_EAR_UP_INNER, '#f6c3ad')) +
      pen.path(DOG_HEAD_FOX, a) +
      pen.path(
        'M48 23c2.5 0 3.5 4 4 9 .8 8 3 14 9 19 8 7.5.5 26-13 26S27 58.5 35 51c6-5 8.2-11 9-19 .5-5 1.5-9 4-9Z',
        WHITE,
      ) +
      mirror(pen.detail(pen.ellipse(35.5, 36, 2.7, 1.8, '#fbd3a8'))) +
      eyes(pen, 34.5, 44.5, irisOn(a)) +
      dogMouth(pen, true),
  }),
});

export const CorgiIcon = createBreedIcon(corgi, 'CorgiIcon');
