import { NO_OUTLINE } from '../_art/pen';
import { dogMouth } from '../_art/dog';
import { ears, mirror, shiftY } from '../_art/shapes';
import { eyes, irisOn } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const pinscher = defineBreed({
  name: 'pinscher',
  species: 'dog',
  backdrop: '#cfe3e0',
  coats: {
    'black-and-tan': ['#3d3536', '#2b2526', '#c98147'],
    red: ['#b56a3a', '#95502a', '#d99a62'],
    blue: ['#7e8894', '#626c78', '#d0a070'],
    chocolate: ['#6f4a38', '#543528', '#c9925e'],
  },
  draw: (pen, [a, b, t]) => ({
    body:
      pen.path('M26 92c0-14 8-23 22-23s22 9 22 23Z', b) +
      mirror(pen.ellipse(42, 86, 5.5, 4, t, '', NO_OUTLINE)),
    head:
      ears(
        pen.path(
          'M28 45C17 35 11 20 12.5 8.5c.4-2.7 3.2-3.6 5.3-2C28.5 14 38 23 43 32Z',
          b,
        ) +
          pen.path(
            'M27 37C20.5 30 17 21 17 13.5 25 19 32 25.5 36 31.5Z',
            '#d3a08a',
          ),
      ) +
      pen.path(
        'M48 26c14 0 23 8 23 20 0 8-4 12.5-8.5 18C58.5 71 54 77 48 77s-10.5-6-14.5-13C29 58.5 25 54 25 46c0-12 9-20 23-20Z',
        a,
      ) +
      pen.path(
        'M48 55c5.5-3 10-2 12 1.5.5 3.5-1 7-3 10.5C54.5 73 51.5 77 48 77s-6.5-4-9-10c-2-3.5-3.5-7-3-10.5 2-3.5 6.5-4.5 12-1.5Z',
        t,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(
        'M48 26c14 0 23 8 23 20 0 8-4 12.5-8.5 18C58.5 71 54 77 48 77s-10.5-6-14.5-13C29 58.5 25 54 25 46c0-12 9-20 23-20Z',
      ) +
      mirror(pen.ellipse(37.5, 37.5, 2.6, 1.8, t, '', NO_OUTLINE)) +
      eyes(pen, 36.5, 46, { radius: 4.7, ...irisOn(a) }) +
      shiftY(1.5, dogMouth(pen, false)),
  }),
});

export const PinscherIcon = createBreedIcon(pinscher, 'PinscherIcon');
