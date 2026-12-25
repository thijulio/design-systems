import { dimWhite } from '../_art/color';
import { dogMouth } from '../_art/dog';
import { ears, mirror } from '../_art/shapes';
import { eyes } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const yorkshireTerrier = defineBreed({
  name: 'yorkshire-terrier',
  species: 'dog',
  backdrop: '#cfe0d2',
  coats: {
    'blue-and-tan': ['#dca05a', '#6f7988', '#f2c98d'],
    parti: ['#dca05a', '#f3ecdf', '#fff6e4'],
  },
  draw: (pen, [a, b, c]) => ({
    body:
      pen.path('M14 92c0-15 13-25 34-25s34 10 34 25Z', b) +
      pen.detail(
        mirror(
          pen.stroke(
            'M27 77c-2 4-3 8-3 13M36 74c-2 5-3 10-3 16',
            a,
            1.8,
            'opacity=".6"',
          ),
        ),
      ),
    head:
      ears(
        pen.path(
          'M22 40C18 30 17.5 20 20 13.5c.8-2 3-2.3 4.5-.8C30 18 36 24 40 30Z',
          a,
        ) +
          pen.path(
            'M24.5 32c-1.2-5-1.3-9-.5-12.5C27.5 23 31 27 33 30.5Z',
            '#f6c3ad',
          ),
      ) +
      pen.path(
        'M48 9c5 0 8 3 7 8-1 4-3 6-7 7-4-1-6-3-7-7-1-5 2-8 7-8Z',
        dimWhite(c),
      ) +
      pen.path(
        'M48 21c17 0 27 9 27 24 1 12 4 23 8 33-6 1-10-1-13-4-1 3-3 5-6 6-3-2-28-2-32 0-3-1-5-3-6-6-3 3-7 5-13 4 4-10 7-21 8-33 0-15 10-24 27-24Z',
        a,
      ) +
      mirror(
        pen.stroke(
          'M42 25C31 30 26 40 25 54M38 24.5C27 28 22 36 21 46',
          c,
          1.8,
          'opacity=".8"',
        ),
      ) +
      pen.path(
        'M48 47.5c10 0 15 4.5 17 11 2 8 1 15.5-2 22.5-3-1-4-3-5-5-1 3-3 6-5 7l-5-4-5 4c-2-1-4-4-5-7-1 2-2 4-5 5-3-7-4-14.5-2-22.5 2-6.5 7-11 17-11Z',
        c,
      ) +
      `<g data-part="bow">${pen.path('M48 20.5l-9-5c-1.5-.8-2.7 0-2.7 1.5v7c0 1.5 1.2 2.3 2.7 1.5ZM48 20.5l9-5c1.5-.8 2.7 0 2.7 1.5v7c0 1.5-1.2 2.3-2.7 1.5Z', '#d8484f') + pen.ellipse(48, 20.5, 2.8, 2.8, '#b2343c')}</g>` +
      eyes(pen, 36, 41) +
      dogMouth(pen, true),
  }),
});

export const YorkshireTerrierIcon = createBreedIcon(
  yorkshireTerrier,
  'YorkshireTerrierIcon',
);
