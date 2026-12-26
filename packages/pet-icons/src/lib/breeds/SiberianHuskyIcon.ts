import { WHITE, dimWhite } from '../_art/color';
import { dogMouth } from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 20C63 20 75.5 28.5 77 42.5C77.4 46.6 78.6 49.4 80 52C81.4 54.6 80.2 57.4 77.6 58.6C74.8 60 72.4 62.4 70 65.4C65 72.4 58 77 48 77C38 77 31 72.4 26 65.4C23.6 62.4 21.2 60 18.4 58.6C15.8 57.4 14.6 54.6 16 52C17.4 49.4 18.6 46.6 19 42.5C20.5 28.5 33 20 48 20Z';
/** White face; the coat's cap comes down between the eyes in a point. */
const MASK =
  'M48 49.5C48.8 43.5 50.2 38 53 34.6C55.6 31.6 59 31 61.2 33.2C61 34.6 61.4 35.8 62 37C63 35.8 64.4 35 66.2 35.4C71 36 73.6 42 74.2 48C74.6 53.5 73 57.5 69.5 60.5C65 70 58 75 48 75C38 75 31 70 26.5 60.5C23 57.5 21.4 53.5 21.8 48C22.4 42 25 36 29.8 35.4C31.6 35 33 35.8 34 37C34.6 35.8 35 34.6 34.8 33.2C37 31 40.4 31.6 43 34.6C45.8 38 47.2 43.5 48 49.5Z';

export const siberianHusky = defineBreed({
  name: 'siberian-husky',
  species: 'dog',
  backdrop: '#f3d9c2',
  coats: {
    gray: ['#6d7a8c', '#566274'],
    black: ['#3d424c', '#2c3038'],
    copper: ['#b9774d', '#975b37'],
    white: ['#e9e2d6', '#d8cfc0'],
  },
  draw: (pen, [a, b]) => ({
    body:
      pen.path('M15 92c0-15 13-24 33-24s33 9 33 24Z', b) +
      pen.path(
        'M25 92c.5-7 2-11.5 4.5-14.5 2.4 1.8 5 1.8 7.5 0 2.8 2.8 6.5 3.8 11 3.8s8.2-1 11-3.8c2.5 1.8 5.1 1.8 7.5 0 2.5 3 4 7.5 4.5 14.5Z',
        dimWhite(WHITE),
        '',
        NO_OUTLINE,
      ),
    head:
      ears(
        pen.path(
          'M22 40C19 30 19.5 18.5 23.5 10.5c1.1-2.1 3.6-2.3 5.2-.6C35 16.5 40 23 43 30Z',
          b,
        ) +
          pen.path(
            'M26.5 31c-1.2-5-.7-9.5 1-13.5C31.5 21.5 34.5 25.5 36.5 29.5Z',
            '#f6dccf',
          ),
      ) +
      pen.path(HEAD, a) +
      pen.path(MASK, WHITE, '', NO_OUTLINE) +
      pen.rim(HEAD) +
      eyes(pen, 35, 45, {
        iris: '#86cdf0',
        radius: 3.4,
        slit: 0.8,
        ring: '#2c3038',
      }) +
      dogMouth(pen, false),
  }),
});

export const SiberianHuskyIcon = createBreedIcon(
  siberianHusky,
  'SiberianHuskyIcon',
);
