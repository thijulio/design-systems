import { NO_OUTLINE } from '../_art/pen';
import { dogBody, dogMouth } from '../_art/dog';
import { ears } from '../_art/shapes';
import { eyes, irisOn } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const labradorRetriever = defineBreed({
  name: 'labrador-retriever',
  species: 'dog',
  backdrop: '#d5e2ea',
  coats: {
    chocolate: ['#7d5136', '#5d3a26', '#93664a'],
    yellow: ['#efd29a', '#d6ae69', '#f9e8c6'],
    black: ['#42444c', '#2c2e35', '#565963'],
    red: ['#c98550', '#a9632f', '#dca377'],
  },
  draw: (pen, [a, b, c]) => ({
    body: dogBody(pen, b, a),
    head:
      pen.path(
        'M48 19c17 0 27 10 27 25 0 9-4 14-8 18.5C62 72 57 77 48 77s-14-5-19-14.5C25 58 21 53 21 44c0-15 10-25 27-25Z',
        a,
      ) +
      pen.path(
        'M48 46c9 0 15 6 15 15 0 10-6 16-15 16s-15-6-15-16c0-9 6-15 15-15Z',
        c,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(
        'M48 19c17 0 27 10 27 25 0 9-4 14-8 18.5C62 72 57 77 48 77s-14-5-19-14.5C25 58 21 53 21 44c0-15 10-25 27-25Z',
      ) +
      ears(
        pen.path(
          'M33 21.5C23 17 13.5 23 11.5 34c-1.7 9.5-.5 19 4 23 3 2.5 6 0 8-5 2.2-6 4-11.5 8-15.5 3-3 5.5-6.5 6-10 .3-2.4-1.7-4-4.5-5Z',
          b,
        ),
      ) +
      eyes(pen, 35.5, 44, irisOn(a)) +
      dogMouth(pen, false),
  }),
});

export const LabradorRetrieverIcon = createBreedIcon(
  labradorRetriever,
  'LabradorRetrieverIcon',
);
