import {
  DOG_HEAD_FOX,
  DOG_EAR_UP_INNER,
  DOG_EAR_UP,
  dogBody,
  dogMouth,
} from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const belgianShepherd = defineBreed({
  name: 'belgian-shepherd',
  species: 'dog',
  backdrop: '#f6dfa0',
  coats: {
    fawn: ['#d39a58', '#b07a3d', '#3a302d'],
    red: ['#b8743f', '#935428', '#332a28'],
    black: ['#46444b', '#323036', '#2a282d'],
  },
  draw: (pen, [a, b, m]) => ({
    body: dogBody(pen, b, a),
    head:
      ears(pen.path(DOG_EAR_UP, m) + pen.path(DOG_EAR_UP_INNER, '#c99a80')) +
      pen.path(DOG_HEAD_FOX, a) +
      pen.path(
        'M48 38c5 0 8 3 12 6 5 3 8 7 6 13-2.5 9-9 19-18 19s-15.5-10-18-19c-2-6 1-10 6-13 4-3 7-6 12-6Z',
        m,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(DOG_HEAD_FOX) +
      eyes(pen, 35, 45, { iris: '#b57a3e', radius: 4 }) +
      dogMouth(pen, true, { nose: '#151213', line: '#120f10' }),
  }),
});

export const BelgianShepherdIcon = createBreedIcon(
  belgianShepherd,
  'BelgianShepherdIcon',
);
