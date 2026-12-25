import { NO_OUTLINE } from '../_art/pen';
import { bib, eyes } from '../_art/features';
import { brows, dogMouth } from '../_art/dog';
import { dimWhite } from '../_art/color';
import { ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const goldenRetriever = defineBreed({
  name: 'golden-retriever',
  species: 'dog',
  backdrop: '#f4c9bd',
  coats: {
    golden: ['#edbb6c', '#cf8c3c', '#fae3b8'],
    cream: ['#f4dfb8', '#dcb77e', '#fff4dc'],
    red: ['#d08a4a', '#a9632c', '#efc08a'],
  },
  draw: (pen, [a, b, c]) => ({
    body:
      pen.path('M15 92c0-15 13-24 33-24s33 9 33 24Z', b) +
      bib(
        pen,
        'M28 74l5 6 4-3 4 6 7-3 7 3 4-6 4 3 5-6',
        'c2 6 2 12 2 18H26c0-6 0-12 2-18Z',
        dimWhite(c),
      ),
    head:
      pen.path(
        'M48 16c17 0 28 11 28 27 0 9-4.5 15-8.5 20.5C63 72 57 77 48 77s-15-5-19.5-13.5C24.5 58 20 52 20 43c0-16 11-27 28-27Z',
        a,
      ) +
      pen.path(
        'M48 40c7 0 9.5 5 14 11 5.5 9-1.5 26-14 26S28.5 60 34 51c4.5-6 7-11 14-11Z',
        c,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(
        'M48 16c17 0 28 11 28 27 0 9-4.5 15-8.5 20.5C63 72 57 77 48 77s-15-5-19.5-13.5C24.5 58 20 52 20 43c0-16 11-27 28-27Z',
      ) +
      ears(
        pen.path(
          'M30.5 20C18 15.5 10 25.5 9.5 42c-.3 9 .5 17 3 24 2-1 3-2.2 4-4 1.2 2.6 2.7 4 5 5 .6-2.2 1.3-3.7 2.5-5.5C28 57 28.7 50 29.5 43c.8-7 3.5-12 7-16.5 1.5-2-2-5.5-6-6.5Z',
          b,
        ),
      ) +
      eyes(pen, 35.5, 43) +
      pen.detail(brows(pen, b)) +
      dogMouth(pen, true),
  }),
});

export const GoldenRetrieverIcon = createBreedIcon(
  goldenRetriever,
  'GoldenRetrieverIcon',
);
