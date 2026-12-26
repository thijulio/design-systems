import { bib, eyes } from '../_art/features';
import { catMouth, whiskers } from '../_art/cat';
import { dimWhite } from '../_art/color';
import { ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const turkishAngora = defineBreed({
  name: 'turkish-angora',
  species: 'cat',
  backdrop: '#a9c9c4',
  coats: {
    white: ['#fffdf8', '#e9e1d4'],
    black: ['#4b4a52', '#36353c'],
    gray: ['#a3abb5', '#848e99'],
    red: ['#e8a467', '#cf8243'],
    cream: ['#f4dcb7', '#dcbc8d'],
  },
  draw: (pen, [a, b]) => ({
    body:
      pen.path('M15 92c0-15 13-24 33-24s33 9 33 24Z', dimWhite(b, 0.88)) +
      bib(
        pen,
        'M27 74l5 5 5-3 5 7 6-3 6 3 5-7 5 3 5-5',
        'c3 6 3 12 2 18H25c-1-6-1-12 2-18Z',
        dimWhite(a),
      ),
    head:
      ears(
        pen.path(
          'M20.5 46C16.5 34 16.5 20.5 19 11c.7-2.6 3.5-3.3 5.3-1.5L44.5 28Z',
          b,
        ) + pen.path('M24.5 36c-1.5-7-1.3-13-.3-18.5L36.5 30Z', '#f4b9b0'),
      ) +
      pen.path(
        'M48 25c18 0 29 9 29.5 23 1 3.5 2.8 6 5 8-1.7 1.2-3.4 1.5-5.3 1.3.4 2.7 0 5-1.2 7.2-2 .2-3.7-.1-5.3-.9C65.5 71.5 58 75.5 48 75.5S30.5 71.5 25.3 63.6c-1.6.8-3.3 1.1-5.3.9-1.2-2.2-1.6-4.5-1.2-7.2-1.9.2-3.6-.1-5.3-1.3 2.2-2 4-4.5 5-8C19 34 30 25 48 25Z',
        a,
      ) +
      eyes(pen, 34, 49, {
        iris: '#5aaee8',
        radius: 4.9,
        slit: 0.55,
        right: { iris: '#eba83a' },
      }) +
      catMouth(pen, { nose: '#eea79c' }) +
      pen.detail(whiskers(pen, '#cfc6b6')),
  }),
});

export const TurkishAngoraIcon = createBreedIcon(
  turkishAngora,
  'TurkishAngoraIcon',
);
