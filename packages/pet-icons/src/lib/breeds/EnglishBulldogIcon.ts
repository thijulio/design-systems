import { INK, dimWhite } from '../_art/color';
import { dogNose } from '../_art/dog';
import { eyes, irisOn } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { shiftY, mirror, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 22c20 0 30 9 30 25 0 5-.5 8 .5 13 2 11-11.5 19-30.5 19s-32.5-8-30.5-19c1-5 .5-8 .5-13 0-16 10-25 30-25Z';

export const englishBulldog = defineBreed({
  name: 'english-bulldog',
  species: 'dog',
  backdrop: '#cfe3e0',
  coats: {
    red: ['#d08a52', '#b06c36', '#fff7ea'],
    fawn: ['#e4c08c', '#c99c61', '#fff7ea'],
    brindle: ['#7b5f4b', '#5a4335', '#fbf3e6'],
    white: ['#fffaf1', '#e8dccb', '#ffffff'],
  },
  draw: (pen, [a, b, w]) => ({
    body:
      pen.path('M11 92c0-14 14-22 37-22s37 8 37 22Z', b) +
      pen.path(
        'M31 92c1-12 7-18 17-18s16 6 17 18Z',
        dimWhite(w),
        '',
        NO_OUTLINE,
      ),
    head:
      pen.path(HEAD, a) +
      pen.path(
        'M48 22c3 0 4 5 4.5 11 .5 6 2 9 4.5 13H39c2.5-4 4-7 4.5-13 .5-6 1.5-11 4.5-11Z',
        w,
        '',
        NO_OUTLINE,
      ) +
      pen.path(
        'M48 45c8 0 14 2 19 6 8 6 9 13 5 19-4 6-13 8-24 8s-20-2-24-8c-4-6-3-13 5-19 5-4 11-6 19-6Z',
        w,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(HEAD) +
      ears(
        pen.path(
          'M31 23C25 16 15 16 11.5 22c-2 4-.5 10 3 13 6-1 13-4 18-8 1.5-1.3.5-3-1.5-4Z',
          b,
        ),
      ) +
      eyes(pen, 32.5, 44, { radius: 4.2, ...irisOn(a) }) +
      mirror(
        pen.path('M39.5 66.5l1.8-4.8 2.4 4.3Z', '#ffffff') +
          pen.stroke('M48 57v4c0 5-12 8-20 3.5', INK, 1.9),
      ) +
      shiftY(-4, dogNose(pen)),
  }),
});

export const EnglishBulldogIcon = createBreedIcon(
  englishBulldog,
  'EnglishBulldogIcon',
);
