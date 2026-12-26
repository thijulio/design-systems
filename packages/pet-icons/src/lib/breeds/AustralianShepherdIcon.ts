import { WHITE, dimWhite } from '../_art/color';
import { dogMouth } from '../_art/dog';
import { bib, eyes, spots } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { ears, mirror } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const australianShepherd = defineBreed({
  name: 'australian-shepherd',
  species: 'dog',
  backdrop: '#d5e2ea',
  coats: {
    'blue-merle': ['#98a4b1', '#5f6b79', '#3a424d', '#c9824a'],
    'red-merle': ['#cf9a78', '#a15f3d', '#7b4226', '#d9985f'],
    black: ['#3f414a', '#2a2c33', '#2a2c33', '#c07a3e'],
    red: ['#a65f38', '#823f22', '#823f22', '#d79a5e'],
  },
  draw: (pen, [a, b, m, t]) => ({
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
      pen.clip(
        'M48 19c16 0 27 10 27 25 0 9-4.5 14-8.5 19C62 72 56 77 48 77s-14-5-18.5-14C25.5 58 21 53 21 44c0-15 11-25 27-25Z',
        spots(pen, m, [
          [36.5, 25.5, 3.6, 2.4],
          [60, 29, 4.6, 3],
          [69, 37, 2.6, 3.6],
          [24, 40, 2, 3.4],
        ]) +
          mirror(
            pen.path(
              'M20 54c5-3 11-2 14 3 2 5 2 12 1 18L22 70Z',
              t,
              '',
              NO_OUTLINE,
            ),
          ),
      ) +
      pen.path(
        'M48 19c3 0 3.8 5 3.8 11 0 8 2.6 13 7.2 19 6 9-1 28-11 28S31 58 37 49c4.6-6 7.2-11 7.2-19 0-6 .8-11 3.8-11Z',
        WHITE,
      ) +
      pen.rim(
        'M48 19c16 0 27 10 27 25 0 9-4.5 14-8.5 19C62 72 56 77 48 77s-14-5-18.5-14C25.5 58 21 53 21 44c0-15 11-25 27-25Z',
      ) +
      mirror(pen.ellipse(36.5, 35.5, 2.8, 1.8, t, '', NO_OUTLINE)) +
      ears(
        pen.path(
          'M39 23C32 15 20 13.5 14 20 8.5 26.5 8 38 10.5 49c2-.6 3.2-1.7 4.2-3.5.8 2.2 2 3.5 4 4.2C21.5 42 26 36 33 32.5c4-2 8-6 6-9.5Z',
          b,
        ),
      ) +
      eyes(pen, 34.5, 45, {
        iris: '#8fc1dd',
        radius: 4,
        right: { iris: '#b5783f' },
      }) +
      dogMouth(pen, true),
  }),
});

export const AustralianShepherdIcon = createBreedIcon(
  australianShepherd,
  'AustralianShepherdIcon',
);
