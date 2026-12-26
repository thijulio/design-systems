import { dogNose } from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { shiftY, mirror, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 19c21 0 32 10 32 26 0 6-2 9-1 15 1 11-12 19-31 19s-32-8-31-19c1-6-1-9-1-15 0-16 11-26 32-26Z';

export const dogueDeBordeaux = defineBreed({
  name: 'dogue-de-bordeaux',
  species: 'dog',
  backdrop: '#cfe0ea',
  coats: {
    red: ['#b9713f', '#955429', '#a35f35'],
    fawn: ['#d9a868', '#b78547', '#c08b54'],
  },
  draw: (pen, [a, b, m]) => ({
    body:
      pen.path('M10 92c0-15 14-23 38-23s38 8 38 23Z', b) +
      pen.path(
        'M41 82c0-4 3-6 7-6s7 2 7 6-3 7-7 10c-4-3-7-6-7-10Z',
        '#f3eadb',
        '',
        NO_OUTLINE,
      ),
    head:
      pen.path(HEAD, a) +
      pen.path(
        'M48 46c10 0 17 3 21 9 5 9-2 23-21 23S22 64 27 55c4-6 11-9 21-9Z',
        m,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(HEAD) +
      ears(
        pen.path(
          'M29 24C21 19 13 23 12 31c-.8 8 1 15 4.5 19 1.5 1.5 3.5 1 4-1 1.5-7 4-12 9-17 2.5-2.5 2.5-6-.5-8Z',
          b,
        ),
      ) +
      mirror(
        pen.stroke('M43.5 25c-2 4-2 7 0 11M31 37.5c3-2 7-1.5 10 1.5', b, 2),
      ) +
      eyes(pen, 34, 44.5, { iris: '#d6a04f', radius: 3.9 }) +
      mirror(pen.stroke('M48 59v3c0 6-12 9-20 4', '#4a281b', 1.9)) +
      shiftY(-2, dogNose(pen, '#7c4634')),
  }),
});

export const DogueDeBordeauxIcon = createBreedIcon(
  dogueDeBordeaux,
  'DogueDeBordeauxIcon',
);
