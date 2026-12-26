import {
  CAT_EAR_INNER,
  CAT_EAR,
  catBody,
  catMouth,
  whiskers,
} from '../_art/cat';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 25c18 0 29 10 29 25 0 16-12 26-29 26S19 66 19 50c0-15 11-25 29-25Z';

export const burmese = defineBreed({
  name: 'burmese',
  species: 'cat',
  backdrop: '#cfe0ea',
  coats: {
    brown: ['#6b4938', '#4e3427', '#7f5b49'],
    chocolate: ['#a07a63', '#7f5c48', '#b8937d'],
    blue: ['#959aa2', '#787e87', '#abb0b7'],
    lilac: ['#d3bfb8', '#b39d96', '#e3d3cd'],
    red: ['#e5aa74', '#ca8a51', '#f3c79c'],
    cream: ['#f3dfbf', '#dcc094', '#fcefd9'],
  },
  draw: (pen, [a, b, c]) => ({
    body: catBody(pen, b, a),
    head:
      ears(pen.path(CAT_EAR, b) + pen.path(CAT_EAR_INNER, '#dba494')) +
      pen.path(HEAD, a) +
      pen.path(
        'M48 48c9 0 14 4 14 12 0 9-6 15-14 15s-14-6-14-15c0-8 5-12 14-12Z',
        b,
        'opacity=".45"',
        NO_OUTLINE,
      ) +
      eyes(pen, 34, 48, { iris: '#eabb45', radius: 5.4, slit: 0.55 }) +
      catMouth(pen, { muzzle: c, nose: '#8f6152' }) +
      whiskers(pen, '#fffaf1cc'),
  }),
});

export const BurmeseIcon = createBreedIcon(burmese, 'BurmeseIcon');
