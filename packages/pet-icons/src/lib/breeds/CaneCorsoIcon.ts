import { dogNose } from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { shiftY, mirror, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 20c18 0 28 9 28 24 0 7-1 11-2 17-1.5 11-11 17-26 17s-24.5-6-26-17c-1-6-2-10-2-17 0-15 10-24 28-24Z';

export const caneCorso = defineBreed({
  name: 'cane-corso',
  species: 'dog',
  backdrop: '#cfe0ea',
  coats: {
    black: ['#424148', '#2e2d33', '#5a5961'],
    gray: ['#8c939c', '#6d747d', '#aeb4bb'],
    fawn: ['#cf9d64', '#ab7a45', '#4a3c36'],
    brindle: ['#6b5140', '#4b382d', '#2f2725'],
  },
  draw: (pen, [a, b, m]) => ({
    body:
      pen.path('M13 92c0-15 13-23 35-23s35 8 35 23Z', b) +
      pen.path(
        'M41 80c0-4 3-6 7-6s7 2 7 6-3 9-7 12c-4-3-7-8-7-12Z',
        '#f3eadb',
        '',
        NO_OUTLINE,
      ),
    head:
      pen.path(HEAD, a) +
      pen.path(
        'M48 46c9 0 14 2 17 6 4 5 4 12 1 17-4 6-10 8.5-18 8.5S34 75 30 69c-3-5-3-12 1-17 3-4 8-6 17-6Z',
        m,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(HEAD) +
      ears(
        pen.path(
          'M35 22C27 16 17 17 14 24c-2.5 6-1 13 3 19 1 1.5 3 1.2 3.8-.4C23.5 37 28 32 34 28c2.5-1.8 3.2-4.5 1-6Z',
          b,
        ),
      ) +
      pen.detail(pen.stroke('M48 26v9', b, 1.8)) +
      eyes(pen, 34.5, 43.5, { iris: '#c08a4c', radius: 4 }) +
      mirror(pen.stroke('M48 60v4c0 4.5-9 6.5-15 2.5', '#1b1718', 1.9)) +
      shiftY(-1, dogNose(pen, '#171314')),
  }),
});

export const CaneCorsoIcon = createBreedIcon(caneCorso, 'CaneCorsoIcon');
