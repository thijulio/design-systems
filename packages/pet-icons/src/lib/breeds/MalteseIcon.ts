import { dogMouth } from '../_art/dog';
import { ears, mirror } from '../_art/shapes';
import { eyes } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const maltese = defineBreed({
  name: 'maltese',
  species: 'dog',
  backdrop: '#f0b9a6',
  coats: { white: ['#fffdf8', '#ebe2d3'] },
  draw: (pen, [a, b]) => ({
    body: pen.detail(pen.path('M14 92c0-15 13-24 34-24s34 9 34 24Z', b)),
    head:
      pen.path(
        'M48 8c5.5 0 9 3.5 8 9-1 4-4 6-8 7-4-1-7-3-8-7-1-5.5 2.5-9 8-9Z',
        b,
      ) +
      pen.path(
        'M48 20c18 0 28 10 28.5 27 .4 13 3 24 6.5 33-6 1.5-11 .5-15-3-4 4-10 6-20 6s-16-2-20-6c-4 3.5-9 4.5-15 3 3.5-9 6.1-20 6.5-33C20 30 30 20 48 20Z',
        a,
      ) +
      ears(
        pen.path(
          'M31 24.5C20.5 29 17 41 16 55c-.6 9-2.2 17-5 25 6 1.5 11 .3 14.5-3C28 66 27 56 27.5 46c.3-8 2.5-13 7-17.5 1.8-2.2-.6-5-3.5-4Z',
          b,
        ),
      ) +
      pen.detail(
        mirror(
          pen.stroke(
            'M43 25c-5 3-8 7-9.5 12M22 49c-.5 9-1.5 17-3.5 25',
            a === b ? b : '#d9cdb9',
            1.5,
          ),
        ),
      ) +
      pen.path(
        'M48 52c-9-4-17 0-19.5 8-1 5.5-.5 10 1.5 14.5 2.5-.3 4.3-1.3 5.5-3 .8 2.6 2.3 4.7 4.5 6 2.3-.8 3.8-2 5-4 .8 1 1.8 1.7 3 2.3 1.2-.6 2.2-1.3 3-2.3 1.2 2 2.7 3.2 5 4 2.2-1.3 3.7-3.4 4.5-6 1.2 1.7 3 2.7 5.5 3 2-4.5 2.5-9 1.5-14.5-2.5-8-10.5-12-19.5-8Z',
        '#f6efe3',
      ) +
      `<g data-part="bow">${pen.path('M48 21.5l-8-4.5c-1.3-.7-2.4 0-2.4 1.3v6.4c0 1.3 1.1 2 2.4 1.3ZM48 21.5l8-4.5c1.3-.7 2.4 0 2.4 1.3v6.4c0 1.3-1.1 2-2.4 1.3Z', '#4f9a8c') + pen.ellipse(48, 21.5, 2.5, 2.5, '#377468')}</g>` +
      eyes(pen, 36.5, 45, { radius: 4.6 }) +
      dogMouth(pen, pen.variant !== 'line'),
  }),
});

export const MalteseIcon = createBreedIcon(maltese, 'MalteseIcon');
