import { dogMouth } from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { shiftY, mirror, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const cotonDeTulear = defineBreed({
  name: 'coton-de-tulear',
  species: 'dog',
  backdrop: '#f4c9bd',
  coats: { white: ['#fffcf5', '#e9dfcf', '#ffffff', '#e3d3ba'] },
  draw: (pen, [a, b, w, e]) => ({
    body: pen.path('M15 92c0-15 12-23 33-23s33 8 33 23Z', b),
    head:
      ears(
        pen.path(
          'M29 26C17 24 9 36 8 52c-.5 9 1 17 4 22l5-3 3 5 5-6c1-14 4-24 10-31 3-5 0-12-6-13Z',
          e,
        ),
      ) +
      pen.path(
        'M48 18c17 0 27 10 27 25 0 12-3 21-7 29l-6-1-4 7-5-3-5 5-5-5-5 3-4-7-6 1c-4-8-7-17-7-29 0-15 10-25 27-25Z',
        a,
      ) +
      mirror(
        pen.path(
          'M47 20c-9 1-17 7-19 18 5 1 8 0 10-2-1 3-1 5 0 7 5-3 8-8 9-14Z',
          w,
          '',
          NO_OUTLINE,
        ) + pen.detail(pen.stroke('M44 24c-3 5-7 8-12 10', b, 1.4)),
      ) +
      eyes(pen, 35.5, 46.5, { radius: 4.7 }) +
      shiftY(1, dogMouth(pen, true)),
  }),
});

export const CotonDeTulearIcon = createBreedIcon(
  cotonDeTulear,
  'CotonDeTulearIcon',
);
