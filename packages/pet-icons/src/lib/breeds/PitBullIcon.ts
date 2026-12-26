import { NO_OUTLINE } from '../_art/pen';
import { WHITE } from '../_art/color';
import { dogMouth } from '../_art/dog';
import { ears } from '../_art/shapes';
import { eyes, irisOn } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const pitBull = defineBreed({
  name: 'pit-bull',
  species: 'dog',
  backdrop: '#f4c9bd',
  coats: {
    blue: ['#8b97a6', '#707c8b'],
    brown: ['#a06a46', '#80502f'],
    black: ['#454348', '#322f35'],
    brindle: ['#6a5142', '#4c392e'],
    fawn: ['#dfb683', '#c4955c'],
    red: ['#c67c4a', '#a56033'],
    white: ['#fbf6ec', '#e2d8c8'],
  },
  draw: (pen, [a, b]) => ({
    body:
      pen.path('M10 92c0-15 14-24 38-24s38 9 38 24Z', b) +
      pen.path('M32 92c1-12 7-18 16-18s15 6 16 18Z', '#f0e8dc', '', NO_OUTLINE),
    head:
      pen.path(
        'M48 20c20 0 31 9 31 24 0 7-2 12-4 16-4 11-14 17-27 17s-23-6-27-17c-2-4-4-9-4-16 0-15 11-24 31-24Z',
        a,
      ) +
      pen.path(
        'M48 20c2 0 2.8 4 3 9 .5 8 3 13 8 18 8 8 5 30-11 30S29 55 37 47c5-5 7.5-10 8-18 .2-5 1-9 3-9Z',
        WHITE,
      ) +
      ears(
        pen.path(
          'M38 23.5C32 15 22 11 14.5 13.5c-1.7.6-2.3 2-2.1 3.7C13.2 24.5 17 31 22.5 35.5c1 .8 2.2.8 3.2.1C31.5 32 36 28.5 38 23.5Z',
          b,
        ),
      ) +
      eyes(pen, 32.5, 44, { radius: 4, ...irisOn(a) }) +
      dogMouth(pen, true),
  }),
});

export const PitBullIcon = createBreedIcon(pitBull, 'PitBullIcon');
