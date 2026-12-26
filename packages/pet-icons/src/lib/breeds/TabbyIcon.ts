import {
  CAT_EAR,
  CAT_EAR_INNER,
  CAT_HEAD,
  catBody,
  catMouth,
  tabbyStripes,
  whiskers,
} from '../_art/cat';
import { WHITE } from '../_art/color';
import { ears, mirror } from '../_art/shapes';
import { eyes } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const tabby = defineBreed({
  name: 'tabby',
  species: 'cat',
  backdrop: '#cfe0d2',
  coats: {
    orange: ['#ee9f60', '#e48d4e', '#c96f35', WHITE],
    gray: ['#a3a8ad', '#8b9197', '#5f666e', '#f6f4ef'],
    brown: ['#b39272', '#987859', '#64492f', '#f5e8d4'],
    cream: ['#f3dcb8', '#e0bd8a', '#c5975f', '#fff6e6'],
    tortie: ['#5f493e', '#46362f', '#d08a4c', '#ecd0ac'],
  },
  draw: (pen, [a, b, s, w]) => ({
    body:
      catBody(pen, b, w) +
      mirror(pen.detail(pen.path('M18 84l9 1c1.2.2 1.2 1.9 0 2l-10 1Z', s))),
    head:
      ears(pen.path(CAT_EAR, b) + pen.path(CAT_EAR_INNER, '#f4b9a4')) +
      pen.path(CAT_HEAD, a) +
      pen.clip(CAT_HEAD, tabbyStripes(pen, s)) +
      eyes(pen, 34, 49, { iris: '#a9c46a', radius: 4.7, slit: 0.55 }) +
      catMouth(pen, { muzzle: w }) +
      whiskers(pen, '#fffaf1cc'),
  }),
});

export const TabbyIcon = createBreedIcon(tabby, 'TabbyIcon');
