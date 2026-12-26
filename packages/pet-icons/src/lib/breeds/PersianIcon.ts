import { bib, eyes } from '../_art/features';
import { catMouth, whiskers } from '../_art/cat';
import { dimWhite } from '../_art/color';
import { ears, mirror, shiftY } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const persian = defineBreed({
  name: 'persian',
  species: 'cat',
  backdrop: '#d9d3ea',
  coats: {
    cream: ['#f7e6cb', '#e6cba3', '#fff5e3'],
    white: ['#fffdf8', '#ebe4d8', '#ffffff'],
    gray: ['#b3bac3', '#949da8', '#c8ced5'],
    black: ['#4b4a52', '#36353c', '#5f5e67'],
    red: ['#e8a467', '#cf8243', '#f5cba0'],
    chocolate: ['#8a6350', '#6f4d3d', '#a07a66'],
  },
  draw: (pen, [a, b, m]) => ({
    body:
      pen.path('M15 92c0-15 13-24 33-24s33 9 33 24Z', dimWhite(b, 0.88)) +
      bib(
        pen,
        'M28 74l5 5 5-3 4 6 6-3 6 3 4-6 5 3 5-5',
        'c2 6 2 12 1 18H27c-1-6-1-12 1-18Z',
        dimWhite(m),
      ),
    head:
      ears(
        pen.path('M19 44C14.5 35 15 27 18 20.5c1-2 3.4-2.3 5-.7L38 31Z', b) +
          pen.path('M22 36c-1-4-.7-7.5.4-10.5L31 32.5Z', '#f0bdb0'),
      ) +
      pen.path(
        'M48 23c18 0 30.5 9 32 23 1 3.5 2.8 6 5.5 8-1.7 1.3-3.5 1.8-5.5 1.7.8 2.8.6 5.3-.6 7.8-1.8.2-3.5-.1-5-.9-.2 2.3-1 4.2-2.6 5.9-1.7-.1-3.1-.6-4.4-1.5C62.5 73 56 76 48 76s-14.5-3-19.4-9c-1.3.9-2.7 1.4-4.4 1.5-1.6-1.7-2.4-3.6-2.6-5.9-1.5.8-3.2 1.1-5 .9-1.2-2.5-1.4-5-.6-7.8-2 .1-3.8-.4-5.5-1.7 2.7-2 4.5-4.5 5.5-8C17.5 32 30 23 48 23Z',
        a,
      ) +
      mirror(pen.stroke('M44 27c-1 3-1.3 5.5-1 8', b, 1.7)) +
      shiftY(-2.5, catMouth(pen, { muzzle: m, nose: '#e39a8e' })) +
      eyes(pen, 32, 50, { iris: '#e8842f', radius: 5.8, slit: 0.66 }) +
      pen.detail(pen.stroke('M44.5 49.5c2-1.5 5-1.5 7 0', b, 1.5)) +
      pen.detail(whiskers(pen, '#ffffffcc')),
  }),
});

export const PersianIcon = createBreedIcon(persian, 'PersianIcon');
