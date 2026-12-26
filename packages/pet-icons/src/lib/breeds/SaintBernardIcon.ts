import { WHITE, dimWhite } from '../_art/color';
import { dogMouth } from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { mirror, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 19c19 0 29 9 29 25 0 6-1.5 9-2 15-1 13-11 20-27 20S22 72 21 59c-.5-6-2-9-2-15 0-16 10-25 29-25Z';

export const saintBernard = defineBreed({
  name: 'saint-bernard',
  species: 'dog',
  backdrop: '#cfe0ea',
  coats: {
    red: ['#b8693a', '#95502a', '#3b2d29'],
    brown: ['#7f5640', '#60402f', '#2f2625'],
    golden: ['#d79a52', '#b77a37', '#45342c'],
  },
  draw: (pen, [a, b, m]) => ({
    body:
      pen.path('M12 92c0-15 14-23 36-23s36 8 36 23Z', b) +
      pen.path(
        'M30 92c1-13 7-20 18-20s17 7 18 20Z',
        dimWhite(WHITE),
        '',
        NO_OUTLINE,
      ),
    head:
      pen.path(HEAD, a) +
      mirror(
        pen.path(
          'M22 40c4-6 13-7 19-1 2 6-1 13-7 15-7 1-13-6-12-14Z',
          m,
          '',
          NO_OUTLINE,
        ),
      ) +
      pen.path(
        'M48 20c4 0 5 6 5.5 12 .5 8 3 11 9 14 8 4 11 10 9 18-2 9-11 15-23.5 15S26 73 24.5 64c-2-8 1-14 9-18 6-3 8.5-6 9-14 .5-6 1.5-12 5.5-12Z',
        WHITE,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(HEAD) +
      ears(
        pen.path(
          'M31 23C21 19 12 25 10 37c-1.5 10 1 20 5.5 24 2 1.8 4.5.6 5.2-2C22.5 51 25 42 32 33c3-4 3-8.5-1-10Z',
          b,
        ),
      ) +
      eyes(pen, 34, 45.5, { iris: '#a8744a', radius: 4 }) +
      dogMouth(pen, true),
  }),
});

export const SaintBernardIcon = createBreedIcon(
  saintBernard,
  'SaintBernardIcon',
);
