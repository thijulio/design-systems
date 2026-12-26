import { dogMouth } from '../_art/dog';
import { eyes, bib } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 17c13 0 22 9 22 24 0 8-2 13-5 20-4 9-9 16-17 16s-13-7-17-16c-3-7-5-12-5-20 0-15 9-24 22-24Z';

export const irishSetter = defineBreed({
  name: 'irish-setter',
  species: 'dog',
  backdrop: '#cfe0ea',
  coats: { red: ['#a9552a', '#873f1c', '#bf6d3f'] },
  draw: (pen, [a, b, c]) => ({
    body:
      pen.path('M18 92c0-14 11-23 30-23s30 9 30 23Z', b) +
      bib(
        pen,
        'M32 74l5 5 4-3 7 6 7-6 4 3 5-5',
        'c2 6 2 12 1 18H31c-1-6-1-12 1-18Z',
        a,
      ),
    head:
      pen.path(HEAD, a) +
      pen.path(
        'M48 48c7 0 11 3 12 9 1 10-4 20-12 20s-13-10-12-20c1-6 5-9 12-9Z',
        c,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(HEAD) +
      ears(
        pen.path(
          'M33 23C22 20 12 33 9 51c-2 11-1 22 3 29l4-4 4 5 3-6 4 2c0-14 2-27 8-38 3-6 3-14.5-2-16Z',
          b,
        ) +
          pen.detail(
            pen.stroke('M20 48c-2 8-3 15-2 22M25 47c-1 6-2 11-1.5 17', a, 1.6),
          ),
      ) +
      eyes(pen, 36, 44, { iris: '#b97a3e', radius: 4 }) +
      dogMouth(pen, false, { nose: '#2b2120', line: '#4d2010' }),
  }),
});

export const IrishSetterIcon = createBreedIcon(irishSetter, 'IrishSetterIcon');
