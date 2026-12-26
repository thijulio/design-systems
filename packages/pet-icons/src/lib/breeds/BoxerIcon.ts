import { INK, WHITE } from '../_art/color';
import { dogBody, dogNose } from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { ears, mirror, shiftY } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const boxer = defineBreed({
  name: 'boxer',
  species: 'dog',
  backdrop: '#d5e2ea',
  coats: {
    fawn: ['#d9a05f', '#bd8042', '#3f3431'],
    brindle: ['#7a5a41', '#5c412e', '#2e2726'],
    white: ['#fbf6ec', '#e2d8c8', '#e9ddcf'],
  },
  draw: (pen, [a, b, m]) => ({
    body: dogBody(pen, b, WHITE),
    head:
      pen.path(
        'M48 19c18 0 28 9 28 25 0 8-2.5 12-3 17-1 11-11 17-25 17s-24-6-25-17c-.5-5-3-9-3-17 0-16 10-25 28-25Z',
        a,
      ) +
      pen.path(
        'M48 47c6 0 10 2.5 14 5 7 3 9 8 8 13-1.5 8-11 13-22 13s-20.5-5-22-13c-1-5 1-10 8-13 4-2.5 8-5 14-5Z',
        m,
        '',
        NO_OUTLINE,
      ) +
      pen.path(
        'M48 19c2 0 2.6 4 2.8 9 .3 7 1.7 13 2.2 19H43c.5-6 1.9-12 2.2-19 .2-5 .8-9 2.8-9Z',
        WHITE,
        '',
        NO_OUTLINE,
      ) +
      pen.path('M42 63h12v8c0 4-3 7-6 7s-6-3-6-7Z', WHITE, '', NO_OUTLINE) +
      pen.rim(
        'M48 19c18 0 28 9 28 25 0 8-2.5 12-3 17-1 11-11 17-25 17s-24-6-25-17c-.5-5-3-9-3-17 0-16 10-25 28-25Z',
      ) +
      ears(
        pen.path(
          'M35 21C27 15 16 16 12.5 24c-3 7-1.5 15.5 2.5 20.5 1.3 1.6 3.3 1.2 4.3-.6C22 38.5 26 34.5 31.5 31c4-2.5 6.5-7.5 3.5-10Z',
          b,
        ),
      ) +
      mirror(pen.detail(pen.stroke('M33 37.5c2-1.5 4.2-1.7 6.2-.7', b, 2))) +
      eyes(pen, 34.5, 45.5, { radius: 4.5 }) +
      mirror(
        pen.stroke(
          'M48 60v3.5c0 4.5-8 6.5-13.5 3',
          m === '#e9ddcf' ? INK : '#1d1817',
          1.9,
        ),
      ) +
      shiftY(-1, dogNose(pen, '#191412')),
  }),
});

export const BoxerIcon = createBreedIcon(boxer, 'BoxerIcon');
