import { NO_OUTLINE } from '../_art/pen';
import { dimWhite, luminance } from '../_art/color';
import { dogMouth } from '../_art/dog';
import { ears, scallop, shiftY } from '../_art/shapes';
import { eyes, irisOn } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const germanSpitz = defineBreed({
  name: 'german-spitz',
  species: 'dog',
  backdrop: '#cfe0ea',
  coats: {
    orange: ['#f0a55c', '#d9853c', '#fbdcae'],
    white: ['#fffdf8', '#e7ddcc', '#ffffff'],
    black: ['#46444a', '#323036', '#6a676e'],
    chocolate: ['#80563f', '#5f3e2c', '#a87c61'],
    cream: ['#f5dfb9', '#dfc08c', '#fff5e0'],
    gray: ['#a1a6ac', '#7e848b', '#dcdfe2'],
  },
  draw: (pen, [a, b, c]) => ({
    body:
      pen.path('M19 92c0-14 11-23 29-23s29 9 29 23Z', dimWhite(b, 0.86)) +
      pen.path(scallop(48, 90, 22, 17, 13), dimWhite(c), '', NO_OUTLINE),
    head:
      ears(
        pen.path(
          'M26 34C22.5 26 22.5 18 24.5 12.5c.8-2 3-2.4 4.5-1C35 16.5 39 22 42 29Z',
          b,
        ) +
          pen.path(
            'M28.5 28c-1.2-4-1-7.5-.3-10.5C31.5 20 34 23 36 26.5Z',
            '#f3c3ad',
          ),
      ) +
      pen.path(
        'M48 20.5C62 20.5 72.5 26 76.5 36 80 38 83 40.5 85.5 44 83.5 45 82 45.5 80.5 45.7 83 49.5 85.5 53.5 87 58.5 85 59 83 59 81.2 58.6 82.8 62.5 83.5 66.5 83.5 71 81 70.7 79 70 77.2 69 77 73 76 76.5 74 80 71.8 79 70 77.5 68.5 75.8 67 79.5 65 82.5 62 85 60.3 83.5 59 81.7 58 79.7 55.5 83 52 85.5 48 87 44 85.5 40.5 83 38 79.7 37 81.7 35.7 83.5 34 85 31 82.5 29 79.5 27.5 75.8 26 77.5 24.2 79 22 80 20 76.5 19 73 18.8 69 17 70 15 70.7 12.5 71 12.5 66.5 13.2 62.5 14.8 58.6 13 59 11 59 9 58.5 10.5 53.5 13 49.5 15.5 45.7 14 45.5 12.5 45 10.5 44 13 40.5 16 38 19.5 36 23.5 26 34 20.5 48 20.5Z',
        luminance(a) < 0.9 ? pen.visible(a) : a,
      ) +
      pen.path(
        'M48 45C53 45 56 47.5 59 50.5 63.5 52 68 51.5 72 49.5 72 62 62 73.5 48 73.5S24 62 24 49.5C28 51.5 32.5 52 37 50.5 40 47.5 43 45 48 45Z',
        c,
        '',
        NO_OUTLINE,
      ) +
      eyes(pen, 37, 42.5, irisOn(a)) +
      shiftY(-4, dogMouth(pen, true)),
  }),
});

export const GermanSpitzIcon = createBreedIcon(germanSpitz, 'GermanSpitzIcon');
