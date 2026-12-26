import { dogMouth } from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { mirror, ears, scallop } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 18c18 0 28 9 28 25 0 6 2 9 1 14l-4 1 1 6-5 0-1 6-5-1c-4 6-9 9-15 9s-11-3-15-9l-5 1-1-6-5 0 1-6-4-1c-1-5 1-8 1-14 0-16 10-25 28-25Z';

export const newfoundland = defineBreed({
  name: 'newfoundland',
  species: 'dog',
  backdrop: '#cfe3e0',
  coats: {
    black: ['#434148', '#2f2d33', '#56545c'],
    brown: ['#74503d', '#56392a', '#8d6651'],
    gray: ['#8d939b', '#6e757d', '#a7adb4'],
  },
  draw: (pen, [a, b, c]) => ({
    body: pen.path(scallop(48, 90, 37, 20, 15), b),
    head:
      pen.path(HEAD, a) +
      pen.path(
        'M48 47c9 0 15 4 16 11 1 10-6 20-16 20s-17-10-16-20c1-7 7-11 16-11Z',
        c,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(HEAD) +
      ears(
        pen.path(
          'M31 23C20 20 11 30 9 44c-1 9 1 17 4 21l4-2 2 4 4-4c0-10 3-19 9-27 4-5 4-11.5-1-13Z',
          b,
        ),
      ) +
      mirror(pen.detail(pen.stroke('M42 23c-3 2-5 5-6 8', c, 1.8))) +
      eyes(pen, 35, 44.5, { iris: '#a8744a', radius: 4.1 }) +
      dogMouth(pen, true, { nose: '#171314', line: '#1b1718' }),
  }),
});

export const NewfoundlandIcon = createBreedIcon(
  newfoundland,
  'NewfoundlandIcon',
);
