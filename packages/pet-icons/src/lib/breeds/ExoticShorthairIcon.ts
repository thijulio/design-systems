import { catMouth, whiskers } from '../_art/cat';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { shiftY, mirror, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 25c21 0 33 10 33 26 0 15-13 26-33 26S15 66 15 51c0-16 12-26 33-26Z';

export const exoticShorthair = defineBreed({
  name: 'exotic-shorthair',
  species: 'cat',
  backdrop: '#cfe3e0',
  coats: {
    red: ['#e69a5a', '#cc7a3a', '#ffe6c8'],
    cream: ['#f4dcb4', '#ddbb87', '#fff4df'],
    blue: ['#98a2ae', '#7b8591', '#bcc4cc'],
    black: ['#46444c', '#323138', '#63616a'],
    white: ['#fffdf8', '#e8dfd1', '#ffffff'],
    brown: ['#a07b59', '#7d5d41', '#e3cba9'],
  },
  draw: (pen, [a, b, m]) => ({
    body: pen.path('M12 92c0-16 13-24 36-24s36 8 36 24Z', b),
    head:
      ears(
        pen.path('M20 41c-2.5-8-2-16 .8-21 .9-1.6 2.8-2 4.2-.8L41 28Z', b) +
          pen.path('M24.5 34c-1-4-.8-8 0-11L34 29Z', '#f0b3a4'),
      ) +
      pen.path(HEAD, a) +
      mirror(pen.ellipse(40, 61.5, 9.5, 7.5, m, '', NO_OUTLINE)) +
      pen.ellipse(48, 68, 7, 4.5, m, '', NO_OUTLINE) +
      eyes(pen, 32.5, 49, { iris: '#e0a244', radius: 5.8, slit: 0.62 }) +
      shiftY(-4, catMouth(pen)) +
      whiskers(pen, '#fffaf1cc'),
  }),
});

export const ExoticShorthairIcon = createBreedIcon(
  exoticShorthair,
  'ExoticShorthairIcon',
);
