import { WHITE, dimWhite } from '../_art/color';
import { bib, eyes } from '../_art/features';
import { dogMouth, foldedEar } from '../_art/dog';
import { ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const borderCollie = defineBreed({
  name: 'border-collie',
  species: 'dog',
  backdrop: '#f6dfa0',
  coats: {
    black: ['#3b3d45', '#292b32'],
    red: ['#a3603c', '#7f4628'],
    'blue-merle': ['#93a0ae', '#5c6876'],
    chocolate: ['#7d5540', '#5f3d2c'],
  },
  draw: (pen, [a, b]) => ({
    body:
      pen.path('M15 92c0-15 13-24 33-24s33 9 33 24Z', b) +
      bib(
        pen,
        'M24 75l6 4 4-3 5 6 9-3 9 3 5-6 4 3 6-4',
        'c3 6 3 11 3 17H21c0-6 0-11 3-17Z',
        dimWhite(WHITE),
      ),
    head:
      pen.path(
        'M48 19c16 0 27 10 27 25 0 9-4.5 14-8.5 19C62 72 56 77 48 77s-14-5-18.5-14C25.5 58 21 53 21 44c0-15 11-25 27-25Z',
        a,
      ) +
      pen.path(
        'M48 19c4 0 5 5 5 11 0 8 3 12 8 18 7 9 0 29-13 29S28 57 35 48c5-6 8-10 8-18 0-6 1-11 5-11Z',
        WHITE,
      ) +
      ears(foldedEar(pen, b)) +
      eyes(pen, 34.5, 44, { iris: '#c98a45', radius: 3.9 }) +
      dogMouth(pen, true),
  }),
});

export const BorderCollieIcon = createBreedIcon(
  borderCollie,
  'BorderCollieIcon',
);
