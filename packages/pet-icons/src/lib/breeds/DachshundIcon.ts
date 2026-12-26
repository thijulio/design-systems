import { NO_OUTLINE } from '../_art/pen';
import { dogMouth } from '../_art/dog';
import { ears, mirror, shiftY } from '../_art/shapes';
import { eyes, irisOn } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const dachshund = defineBreed({
  name: 'dachshund',
  species: 'dog',
  backdrop: '#f6dfa0',
  coats: {
    'black-and-tan': ['#40342f', '#2d2420', '#c9854a'],
    red: ['#b3693a', '#8d4c26', '#cf8d58'],
    cream: ['#e9c793', '#cfa467', '#f6e1bb'],
    chocolate: ['#6f4a38', '#543528', '#c9925e'],
  },
  draw: (pen, [a, b, t]) => ({
    body:
      pen.path('M24 92c0-14 9-22 24-22s24 8 24 22Z', b) +
      mirror(pen.ellipse(41, 86, 6, 4.5, t, '', NO_OUTLINE)),
    head:
      pen.path(
        'M48 16c14 0 23 8 23 21 0 8-5 12.5-8 18-2.5 6-3 10-4 15.5C57.5 78 53.5 82 48 82s-9.5-4-11-11.5C36 65 35.5 61 33 55c-3-5.5-8-10-8-18 0-13 9-21 23-21Z',
        a,
      ) +
      pen.path(
        'M48 56c5 0 8 2.5 10.5 6 .6 4-.2 7-1 10.5C56 79 53 82 48 82s-8-3-9.5-9.5c-.8-3.5-1.6-6.5-1-10.5C40 58.5 43 56 48 56Z',
        t,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(
        'M48 16c14 0 23 8 23 21 0 8-5 12.5-8 18-2.5 6-3 10-4 15.5C57.5 78 53.5 82 48 82s-9.5-4-11-11.5C36 65 35.5 61 33 55c-3-5.5-8-10-8-18 0-13 9-21 23-21Z',
      ) +
      mirror(pen.ellipse(37, 33.5, 2.9, 2, t, '', NO_OUTLINE)) +
      ears(
        pen.path(
          'M34 18.5C22 15 13.5 26 12.5 45 11.8 60 15 74 21.5 74c7 0 9-11 8.5-23-.3-9 2.5-15 7-21 3-4.5 1-10-3-11.5Z',
          b,
        ),
      ) +
      eyes(pen, 37, 41, { radius: 4, ...irisOn(a) }) +
      shiftY(7, dogMouth(pen, false)),
  }),
});

export const DachshundIcon = createBreedIcon(dachshund, 'DachshundIcon');
