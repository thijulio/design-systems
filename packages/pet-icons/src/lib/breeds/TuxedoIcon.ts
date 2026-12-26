import {
  CAT_EAR,
  CAT_EAR_INNER,
  CAT_HEAD,
  catBody,
  catMouth,
  whiskers,
} from '../_art/cat';
import { WHITE } from '../_art/color';
import { ears } from '../_art/shapes';
import { eyes } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const tuxedo = defineBreed({
  name: 'tuxedo',
  species: 'cat',
  backdrop: '#f6dfa0',
  coats: {
    black: ['#3a3f49', '#2b2f37'],
    gray: ['#8792a0', '#6f7a88'],
    orange: ['#ea9c5e', '#d98546'],
    chocolate: ['#8a6350', '#6f4d3d'],
    cream: ['#f0d6b0', '#ddbd90'],
  },
  draw: (pen, [a, b]) => ({
    body: catBody(pen, b, '#eee4d6'),
    head:
      ears(pen.path(CAT_EAR, b) + pen.path(CAT_EAR_INNER, '#e2a099')) +
      pen.path(CAT_HEAD, a) +
      pen.clip(
        CAT_HEAD,
        pen.path(
          'M48 38c2 8 6 11 11 15 7 6 7 24-11 24S30 59 37 53c5-4 9-7 11-15Z',
          WHITE,
        ),
      ) +
      pen.rim(CAT_HEAD) +
      eyes(pen, 33.5, 49, { iris: '#f0c94a', radius: 4.7, slit: 0.5 }) +
      catMouth(pen, {}) +
      whiskers(pen, '#ffffffbb'),
  }),
});

export const TuxedoIcon = createBreedIcon(tuxedo, 'TuxedoIcon');
