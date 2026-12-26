import { NO_OUTLINE } from '../_art/pen';
import { WHITE, dimWhite } from '../_art/color';
import { bib, eyes } from '../_art/features';
import { dogMouth } from '../_art/dog';
import { ears, mirror } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 20c18 0 30 10.5 30 26 0 9-4.5 14.5-9.5 19C62.5 72 56.5 77 48 77s-14.5-5-20.5-12C22.5 60.5 18 55 18 46c0-15.5 12-26 30-26Z';
/** White cheeks and muzzle, with a narrow blaze up the forehead. */
const MASK =
  'M48 27c1.6 6 2.6 13 6.5 17.5 3.8 4.8 9 6 14 4.3 3.6-1.2 6.8.6 6.3 4.2-.7 4.7-3.2 8.3-6.3 11.5C62 71 56.5 76.5 48 76.5S34 71 27.5 64.5c-3.1-3.2-5.6-6.8-6.3-11.5-.5-3.6 2.7-5.4 6.3-4.2 5 1.7 10.2.5 14-4.3C45.4 40 46.4 33 48 27Z';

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
      bib(
        pen,
        'M25 78l6 3 3-4 5 6 9-3 9 3 5-6 3 4 6-3',
        'c1 5 1 9 1 14H24c0-5 0-9 1-14Z',
        dimWhite(WHITE),
      ),
    head:
      ears(
        pen.path(
          'M23 41C18.5 31 18 20 21 12.5c1-2.4 3.7-2.8 5.6-1.1C33.5 17.5 39 23.5 42 30Z',
          b,
        ) +
          pen.path(
            'M26.5 31c-1.3-4.7-1.5-9-.7-12.7C29.7 21.5 33 25 35.3 29Z',
            '#f3cdbd',
          ),
      ) +
      pen.path(HEAD, a) +
      pen.path(MASK, WHITE, '', NO_OUTLINE) +
      mirror(pen.ellipse(37, 36.5, 3.6, 2.3, WHITE, '', NO_OUTLINE)) +
      pen.rim(HEAD) +
      eyes(pen, 35, 45, { iris: '#5fa8d3', radius: 3.9, slit: 0.82 }) +
      dogMouth(pen, true),
  }),
});

export const SiberianHuskyIcon = createBreedIcon(
  siberianHusky,
  'SiberianHuskyIcon',
);
