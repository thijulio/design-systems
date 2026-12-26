import { catBody, catMouth, whiskers } from '../_art/cat';
import { ears } from '../_art/shapes';
import { eyes } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const scottishFold = defineBreed({
  name: 'scottish-fold',
  species: 'cat',
  backdrop: '#f6dfa0',
  coats: {
    gray: ['#a7adb5', '#868d97', '#c3c8ce'],
    cream: ['#f4dcb7', '#dcbc8d', '#fdf0d9'],
    white: ['#fffdf8', '#ddd4c6', '#ffffff'],
    black: ['#4b4a52', '#36353c', '#5f5e67'],
    red: ['#e8a467', '#cf8243', '#f5cba0'],
  },
  draw: (pen, [a, b, c]) => ({
    body: catBody(pen, b, c),
    head:
      pen.path(
        'M48 22c20 0 33 11 33 28 0 16-13 25-33 25S15 66 15 50c0-17 13-28 33-28Z',
        a,
      ) +
      ears(
        pen.path(
          'M20.5 40C18 32 20 24.5 27 21.5c6-2 12.5-.5 16.5 4C39 31 34 33.5 29 34.5c-4 .8-6 2.5-8.5 5.5Z',
          b,
        ),
      ) +
      eyes(pen, 33, 48.5, { iris: '#e9a53c', radius: 6, slit: 0.7 }) +
      catMouth(pen, { muzzle: c, nose: '#d58f86' }) +
      whiskers(pen, '#ffffffcc'),
  }),
});

export const ScottishFoldIcon = createBreedIcon(
  scottishFold,
  'ScottishFoldIcon',
);
