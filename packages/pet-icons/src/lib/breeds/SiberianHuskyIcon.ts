import { NO_OUTLINE } from '../_art/pen';
import { WHITE, dimWhite } from '../_art/color';
import { bib, eyes } from '../_art/features';
import { dogMouth } from '../_art/dog';
import { ears, mirror } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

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
          'M21 42C18 31 18 19 21 11.5c.9-2.3 3.7-2.7 5.4-.9C33 17 38 23.5 41 30Z',
          b,
        ) +
          pen.path(
            'M25 32c-1-5.5-1-10.5 0-15C29.5 21 33 25.5 35.5 30Z',
            '#f3cdbd',
          ),
      ) +
      pen.path(
        'M48 21c18 0 29 10 29.5 25 1 3 2.5 5.5 4.5 7.5-2 1-3.8 1.2-5.5 1 .3 2.5-.2 4.7-1.5 6.5-1.8.2-3.5 0-5-.5C64 71 57 77 48 77S32 71 26 60.5c-1.5.5-3.2.7-5 .5-1.3-1.8-1.8-4-1.5-6.5-1.7.2-3.5 0-5.5-1 2-2 3.5-4.5 4.5-7.5C19 31 30 21 48 21Z',
        a,
      ) +
      pen.path(
        'M48 48c1.7-9 5.2-14 11.7-14.5C68 33 74 40 74.5 48.5c.2 4-1.5 7.5-5 11C63 70.5 57 77 48 77s-15-6.5-21.5-17.5c-3.5-3.5-5.2-7-5-11C22 40 28 33 36.3 33.5 42.8 34 46.3 39 48 48Z',
        WHITE,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(
        'M48 21c18 0 29 10 29.5 25 1 3 2.5 5.5 4.5 7.5-2 1-3.8 1.2-5.5 1 .3 2.5-.2 4.7-1.5 6.5-1.8.2-3.5 0-5-.5C64 71 57 77 48 77S32 71 26 60.5c-1.5.5-3.2.7-5 .5-1.3-1.8-1.8-4-1.5-6.5-1.7.2-3.5 0-5.5-1 2-2 3.5-4.5 4.5-7.5C19 31 30 21 48 21Z',
      ) +
      mirror(pen.stroke('M31 38.5c1.6-1.4 4-1.7 6-.8', a, 2)) +
      eyes(pen, 35, 46, { iris: '#7cc7ee', radius: 4 }) +
      dogMouth(pen, false),
  }),
});

export const SiberianHuskyIcon = createBreedIcon(
  siberianHusky,
  'SiberianHuskyIcon',
);
