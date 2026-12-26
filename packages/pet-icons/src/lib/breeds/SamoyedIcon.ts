import { INK, dimWhite } from '../_art/color';
import { dogNose } from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { mirror, ears, scallop } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const samoyed = defineBreed({
  name: 'samoyed',
  species: 'dog',
  backdrop: '#cfe0ea',
  coats: {
    white: ['#fffdf8', '#e6ddce', '#ffffff'],
    cream: ['#f8ead0', '#e2cba5', '#fff8ea'],
  },
  draw: (pen, [a, b, w]) => ({
    body:
      pen.path(scallop(48, 88, 37, 19, 15), b) +
      pen.path(scallop(48, 92, 21, 17, 11), dimWhite(w), '', NO_OUTLINE),
    head:
      ears(
        pen.path('M20 38c-2-9-1-17 2-22.5 1.2-2 3.6-2.3 5.3-.8L42 28Z', b) +
          pen.path('M25 32c-.6-5 0-9.5 1.5-13L35 28Z', '#f1c5b4'),
      ) +
      pen.path(scallop(48, 49, 34, 29, 19, 0.58), a) +
      pen.path(
        'M48 44c10 0 18 4 18 13 0 11-8 19-18 19s-18-8-18-19c0-9 8-13 18-13Z',
        w,
        '',
        NO_OUTLINE,
      ) +
      eyes(pen, 35.5, 45, { radius: 4 }) +
      mirror(pen.stroke('M48 61v3.5c0 5-11 5.5-14.5-1', INK, 1.9)) +
      pen.path('M43.5 68h9c0 4-1.5 7-4.5 7s-4.5-3-4.5-7Z', '#ec7f7c') +
      dogNose(pen),
  }),
});

export const SamoyedIcon = createBreedIcon(samoyed, 'SamoyedIcon');
