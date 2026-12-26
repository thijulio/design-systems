import { NO_OUTLINE } from '../_art/pen';
import { catMouth, whiskers } from '../_art/cat';
import { ears } from '../_art/shapes';
import { eyes } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const britishShorthair = defineBreed({
  name: 'british-shorthair',
  species: 'cat',
  backdrop: '#f3dcc0',
  coats: {
    blue: ['#9dacb9', '#8494a3', '#b4c0cb'],
    cream: ['#f0d6b0', '#ddbd90', '#f9e8cd'],
    chocolate: ['#8a6350', '#6f4d3d', '#a07a66'],
    black: ['#4b4a52', '#36353c', '#5f5e67'],
    red: ['#e8a467', '#cf8243', '#f5cba0'],
    white: ['#fffdf8', '#e4dccf', '#ffffff'],
    lilac: ['#cfbdb8', '#b29e99', '#e0d2ce'],
  },
  draw: (pen, [a, b, m]) => ({
    body:
      pen.path('M12 92c0-16 14-23 36-23s36 7 36 23Z', b) +
      pen.path('M34 92c0-11 5-18 14-18s14 7 14 18Z', a, '', NO_OUTLINE),
    head:
      ears(
        pen.path('M19 48C15.5 38 16 29 19 21.5c1-2.3 3.6-2.8 5.4-1L42 32Z', b) +
          pen.path('M23 39c-1-5-.6-9 .8-12.5L34 34Z', '#d9b0ac'),
      ) +
      pen.path(
        'M48 25c20 0 34 10 34 26 0 9-5 15-10 18.5-6 4-14 5.5-24 5.5s-18-1.5-24-5.5C19 66 14 60 14 51c0-16 14-26 34-26Z',
        a,
      ) +
      eyes(pen, 33, 49, { iris: '#ee9a35', radius: 5.2, slit: 0.62 }) +
      catMouth(pen, { muzzle: m, nose: '#6b6470' }) +
      whiskers(pen, '#ffffffbb'),
  }),
});

export const BritishShorthairIcon = createBreedIcon(
  britishShorthair,
  'BritishShorthairIcon',
);
