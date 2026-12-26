import { dogMouth } from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { ears, scallop } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 18c18 0 28 9 28 25 0 6 2 9 1 14l-4 1 1 6-5 0-1 6-5-1c-4 6-9 9-15 9s-11-3-15-9l-5 1-1-6-5 0 1-6-4-1c-1-5 1-8 1-14 0-16 10-25 28-25Z';

export const estrelaMountainDog = defineBreed({
  name: 'estrela-mountain-dog',
  species: 'dog',
  backdrop: '#cfe3e0',
  coats: {
    fawn: ['#d3a263', '#b08144', '#3f3431'],
    gray: ['#99948d', '#77726c', '#3d393a'],
    brindle: ['#7f644e', '#5d4737', '#2f2826'],
  },
  draw: (pen, [a, b, m]) => ({
    body: pen.path(scallop(48, 90, 36, 20, 15), b),
    head:
      pen.path(HEAD, a) +
      pen.path(
        'M48 45c9 0 14 3 16 9 3 10-4 23-16 23S29 64 32 54c2-6 7-9 16-9Z',
        m,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(HEAD) +
      ears(
        pen.path(
          'M34 21C25 16 16 22 14 31c-1 7 0 13 3 18 1 1.6 3 1.3 3.7-.4C23 43 27 37 33 31c3-3 5-8 1-10Z',
          m,
        ),
      ) +
      eyes(pen, 35, 43.5, { iris: '#c18e4c', radius: 4 }) +
      dogMouth(pen, true, { nose: '#171314', line: '#1b1718' }),
  }),
});

export const EstrelaMountainDogIcon = createBreedIcon(
  estrelaMountainDog,
  'EstrelaMountainDogIcon',
);
