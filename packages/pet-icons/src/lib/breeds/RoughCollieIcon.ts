import { WHITE, dimWhite } from '../_art/color';
import { dogMouth } from '../_art/dog';
import { eyes, bib } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { shiftY, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 21c13 0 22 8 23 20l7 12-6 0 1 8-8-1c-4 9-9 18-17 18s-13-9-17-18l-8 1 1-8-6 0 7-12c1-12 10-20 23-20Z';

export const roughCollie = defineBreed({
  name: 'rough-collie',
  species: 'dog',
  backdrop: '#f4c9bd',
  coats: {
    golden: ['#d08d4a', '#ad6d30'],
    tricolor: ['#3f3b40', '#2c292e'],
    'blue-merle': ['#96a2af', '#64707d'],
  },
  draw: (pen, [a, b]) => ({
    body:
      pen.path('M11 92c0-16 13-24 37-24s37 8 37 24Z', b) +
      bib(
        pen,
        'M20 72l6 5 5-3 5 7 5-3 7 6 7-6 5 3 5-7 5 3 6-5',
        'c4 7 5 13 4 20H16c-1-7 0-13 4-20Z',
        dimWhite(WHITE),
      ),
    head:
      ears(
        pen.path(
          'M34 29C31 19 23 11 17 13c-3.5 1.5-4 7-2 12 1.6 4 4 5 6.5 3.5C22 33 23 37 25 40Z',
          b,
        ) + pen.path('M17 13c5-1 10 3 13 9-5 0-9 2-12 6-4-4-6-13-1-15Z', a),
      ) +
      pen.path(HEAD, a) +
      pen.path(
        'M48 21c2.5 0 3 8 3.5 15 .5 6 2 11 5 17 4 9 0 25-8.5 25S35 62 39.5 53c3-6 4.5-11 5-17 .5-7 1-15 3.5-15Z',
        WHITE,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(HEAD) +
      eyes(pen, 36.5, 44, { iris: '#a8744a', radius: 3.8 }) +
      shiftY(2, dogMouth(pen, false)),
  }),
});

export const RoughCollieIcon = createBreedIcon(roughCollie, 'RoughCollieIcon');
