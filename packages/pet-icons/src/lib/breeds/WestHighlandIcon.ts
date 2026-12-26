import { dogBody, dogMouth } from '../_art/dog';
import { eyes } from '../_art/features';
import { mirror, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const westHighland = defineBreed({
  name: 'west-highland',
  species: 'dog',
  backdrop: '#f6dfa0',
  coats: { white: ['#fffdf6', '#e9dfcf', '#ffffff'] },
  draw: (pen, [a, b, w]) => ({
    body: dogBody(pen, b, w),
    head:
      ears(
        pen.path('M24 36c-3-8-3-17-.5-23 1-2.2 3.3-2.5 5-1L41 25Z', b) +
          pen.path('M27.5 29c-1.2-5-1-9 0-12.5L35 25Z', '#f1bfae'),
      ) +
      pen.path(
        'M48 19c7 0 12 2 16 5l5-1-1 5 7 3-3 4 7 6-5 3 5 8-6 1 3 8-7 0 1 8-7-2-2 7-6-3-7 7-7-7-6 3-2-7-7 2 1-8-7 0 3-8-6-1 5-8-5-3 7-6-3-4 7-3-1-5 5 1c4-3 9-5 16-5Z',
        a,
      ) +
      mirror(
        pen.detail(
          pen.stroke('M28 57l-5 3M31 64l-4 5M39 69l-2 5M30 34l-4-3', b, 1.5),
        ),
      ) +
      eyes(pen, 36.5, 45, { radius: 4 }) +
      dogMouth(pen, true),
  }),
});

export const WestHighlandIcon = createBreedIcon(
  westHighland,
  'WestHighlandIcon',
);
