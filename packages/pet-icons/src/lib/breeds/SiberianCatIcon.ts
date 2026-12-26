import { dimWhite } from '../_art/color';
import { catMouth, whiskers, tabbyStripes } from '../_art/cat';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { mirror, ears, scallop } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 25c18 0 30 9 30 24l5 5-5 2 3 6-6 1 1 6-7-1c-5 6-12 9-21 9s-16-3-21-9l-7 1 1-6-6-1 3-6-5-2 5-5c0-15 12-24 30-24Z';

export const siberianCat = defineBreed({
  name: 'siberian-cat',
  species: 'cat',
  backdrop: '#f6dfa0',
  coats: {
    brown: ['#a58160', '#7f6146', '#4f382a', '#f6e7d0'],
    silver: ['#c0c5ca', '#9ba3ab', '#59616b', '#fbfaf6'],
    black: ['#47454d', '#33323a', '#33323a', '#6a6770'],
    blue: ['#98a2ae', '#7a8592', '#5b6672', '#dfe3e7'],
    red: ['#e39c5e', '#c97b3f', '#a5592a', '#fff0da'],
    cream: ['#f2dcb8', '#dabb8a', '#c09762', '#fff8ea'],
    white: ['#fffdf8', '#e6ddcf', '#eee6da', '#ffffff'],
  },
  draw: (pen, [a, b, s, w]) => ({
    body:
      pen.path(scallop(48, 91, 37, 23, 17), b) +
      pen.path(scallop(48, 88, 19, 15, 11), dimWhite(w), '', NO_OUTLINE),
    head:
      ears(
        pen.path('M20 45c-3-10-3-21 0-28 1-2.4 3.5-2.8 5.3-1L44 29Z', b) +
          pen.path('M24.5 37c-1.5-6-1.2-11 0-15.5L36 30.5Z', '#efb9a6') +
          pen.detail(pen.stroke('M26 36l3-8M31 35l1.5-6', w, 1.6)),
      ) +
      pen.path(HEAD, a) +
      pen.clip(HEAD, tabbyStripes(pen, s)) +
      mirror(pen.ellipse(41, 61.5, 9.5, 7.5, w, '', NO_OUTLINE)) +
      pen.ellipse(48, 68, 7, 5, w, '', NO_OUTLINE) +
      eyes(pen, 33.5, 49, { iris: '#a9bf55', radius: 5, slit: 0.52, ring: w }) +
      catMouth(pen) +
      pen.detail(whiskers(pen, '#ffffffdd')),
  }),
});

export const SiberianCatIcon = createBreedIcon(siberianCat, 'SiberianCatIcon');
