import { dogBody, dogMouth } from '../_art/dog';
import { eyes, irisOn } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { ears, shiftY } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const chihuahua = defineBreed({
  name: 'chihuahua',
  species: 'dog',
  backdrop: '#f6dfa0',
  coats: {
    fawn: ['#e4b57a', '#c99153', '#fae6c4'],
    cream: ['#f6e3c1', '#e0c293', '#fffaf0'],
    black: ['#45424a', '#322f36', '#c98a4e'],
    chocolate: ['#80553c', '#613c29', '#d3a076'],
    red: ['#cd7c44', '#a85d2c', '#f3cfa3'],
    white: ['#fffaf1', '#e6dccb', '#fffefb'],
  },
  draw: (pen, [a, b, c]) => ({
    body: dogBody(pen, b, c),
    head:
      ears(
        pen.path(
          'M31 45C16 42 5.5 29 5 16.5c-.1-2.8 2.3-4.3 4.7-3.3C23 18.5 35 26 40 34Z',
          b,
        ) +
          pen.path(
            'M29.5 39C19 36 11.5 27.5 10.5 19 20 23 30 29 34.5 34.5Z',
            '#efb9a4',
          ),
      ) +
      pen.path(
        'M48 22c17 0 27 10 27 24 0 10-7 14.5-13 19.5C58 70 54.5 76 48 76s-10-6-14-10.5C28 60.5 21 56 21 46c0-14 10-24 27-24Z',
        a,
      ) +
      pen.path(
        'M48 52c6-3 11.5-1 12.5 4 .6 4-1.5 8-4 11.5C54 71.5 52 76 48 76s-6-4.5-8.5-8.5c-2.5-3.5-4.6-7.5-4-11.5 1-5 6.5-7 12.5-4Z',
        c,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(
        'M48 22c17 0 27 10 27 24 0 10-7 14.5-13 19.5C58 70 54.5 76 48 76s-10-6-14-10.5C28 60.5 21 56 21 46c0-14 10-24 27-24Z',
      ) +
      eyes(pen, 34, 46, { radius: 6, ...irisOn(a) }) +
      shiftY(1.5, dogMouth(pen, false)),
  }),
});

export const ChihuahuaIcon = createBreedIcon(chihuahua, 'ChihuahuaIcon');
