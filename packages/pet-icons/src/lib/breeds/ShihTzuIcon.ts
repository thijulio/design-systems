import { NO_OUTLINE } from '../_art/pen';
import { WHITE } from '../_art/color';
import { dogMouth } from '../_art/dog';
import { ears, mirror, shiftY } from '../_art/shapes';
import { eyes, irisOn } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const shihTzu = defineBreed({
  name: 'shih-tzu',
  species: 'dog',
  backdrop: '#d5e2ea',
  coats: {
    'gold-and-white': ['#d9a05f', '#c1864a'],
    'black-and-white': ['#4c4a50', '#38363c'],
    liver: ['#94664c', '#774c36'],
    gray: ['#9aa0a8', '#7d848d'],
    white: ['#fbf6ec', '#e6dccb'],
  },
  draw: (pen, [a, b]) => ({
    body: pen.path('M14 92c0-15 13-24 34-24s34 9 34 24Z', '#efe6d6'),
    head:
      pen.path(
        'M48 6c6 0 10 4 9 10-1 4-4 7-9 8-5-1-8-4-9-8-1-6 3-10 9-10Z',
        a,
      ) +
      pen.path(
        'M48 20c19 0 30 10 30 27 0 18-12 31-30 31S18 65 18 47c0-17 11-27 30-27Z',
        WHITE,
      ) +
      mirror(
        pen.path(
          'M44 20.5C28 21 18 31 18 47c0 6 1.5 11 4 15.5 8 2 17-3 20-11 2.5-8 4-20 2-31Z',
          pen.visible(a),
          '',
          NO_OUTLINE,
        ),
      ) +
      ears(
        pen.path(
          'M30 22C17 22 10 35 9 52c-.5 10 0 18 2 25 4-.5 6-2 8-4.5 1.5 2 3.5 3 6 3 3-8 4-16 4-24 0-10 2-18 6-24 1.5-2.5-1.5-5.5-5-5.5Z',
          b,
        ),
      ) +
      pen.path(
        'M48 53c-9-4-18 0-21 9-1 5-1 9 .5 13 3-.3 5-1.5 6.5-3.5 0 3 1 6 3 8.5 3-.8 5-2.5 6-5 1 2 3 3.5 5 4.5 2-1 4-2.5 5-4.5 1 2.5 3 4.2 6 5 2-2.5 3-5.5 3-8.5 1.5 2 3.5 3.2 6.5 3.5 1.5-4 1.5-8 .5-13-3-9-12-13-21-9Z',
        '#fff',
      ) +
      mirror(
        pen.detail(
          pen.stroke(
            'M44 63c-3 2-6 5-7.5 9M41 60c-4 1-7.5 4-9 8',
            '#e4d8c4',
            1.5,
          ),
        ),
      ) +
      pen.path('M46 20h4l2 28h-8Z', WHITE, '', NO_OUTLINE) +
      `<g data-part="bow">${pen.path('M48 22l-8-4.5c-1.3-.7-2.4 0-2.4 1.3v6.4c0 1.3 1.1 2 2.4 1.3ZM48 22l8-4.5c1.3-.7 2.4 0 2.4 1.3v6.4c0 1.3-1.1 2-2.4 1.3Z', '#5b8fc9') + pen.ellipse(48, 22, 2.5, 2.5, '#3f70a8')}</g>` +
      eyes(pen, 35.5, 46, { radius: 4.6, ...irisOn(a) }) +
      shiftY(0, dogMouth(pen, pen.variant !== 'line')),
  }),
});

export const ShihTzuIcon = createBreedIcon(shihTzu, 'ShihTzuIcon');
