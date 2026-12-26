import { INK } from '../_art/color';
import { dogBody, dogNose } from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { mirror, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 19c14 0 22 9 22 23 0 6 1 10 1 16 0 13-9 21-23 21s-23-8-23-21c0-6 1-10 1-16 0-14 8-23 22-23Z';

export const bassetHound = defineBreed({
  name: 'basset-hound',
  species: 'dog',
  backdrop: '#cfe3e0',
  coats: {
    tricolor: ['#a9653a', '#3b3331', '#fffaf1'],
    red: ['#c9793f', '#ab5f2c', '#fffaf1'],
    lemon: ['#ecc182', '#d8a55f', '#fffaf1'],
  },
  draw: (pen, [a, b, w]) => ({
    body: dogBody(pen, b, w),
    head:
      ears(
        pen.path(
          'M33 24C22 21 12 35 8 55c-2.5 13-1.5 26 4 29 6 2.5 12-5 14.5-17C28.5 57 29 46 35 36c3-5 3-10.5-2-12Z',
          a,
        ),
      ) +
      pen.path(HEAD, a) +
      pen.path(
        'M48 19c4 0 4.5 7 5 14 .6 7 3 9 8 13 9 6 9 14 5 22-3 7-10 11-18 11s-15-4-18-11c-4-8-4-16 5-22 5-4 7.4-6 8-13 .5-7 1-14 5-14Z',
        w,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(HEAD) +
      mirror(pen.path('M30 48c1 4 7 5 10 1Z', '#e8a99a', '', NO_OUTLINE)) +
      eyes(pen, 35.5, 44.5, { radius: 3.9 }) +
      mirror(pen.stroke('M29.5 41.5c3-3.5 8-3.5 11.5 0', b, 2)) +
      mirror(pen.stroke('M48 61v4c0 5-9 7-15 3', INK, 1.9)) +
      dogNose(pen),
  }),
});

export const BassetHoundIcon = createBreedIcon(bassetHound, 'BassetHoundIcon');
