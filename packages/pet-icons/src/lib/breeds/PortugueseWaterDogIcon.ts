import { WHITE, dimWhite } from '../_art/color';
import { dogMouth } from '../_art/dog';
import { eyes, irisOn } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { ears, scallop } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const portugueseWaterDog = defineBreed({
  name: 'portuguese-water-dog',
  species: 'dog',
  backdrop: '#f6dfa0',
  coats: {
    black: ['#46434a', '#323036', '#5d5a62'],
    brown: ['#7a5440', '#5b3c2c', '#946d58'],
    white: ['#fdf6ea', '#e5d9c6', '#ffffff'],
  },
  draw: (pen, [a, b, c]) => ({
    body:
      pen.path(scallop(48, 90, 31, 20, 13), b) +
      pen.path(
        'M40 82c0-4 3-7 8-7s8 3 8 7-3 8-8 10c-5-2-8-6-8-10Z',
        dimWhite(WHITE),
        '',
        NO_OUTLINE,
      ),
    head:
      ears(pen.path(scallop(19, 48, 10.5, 19, 11), b)) +
      pen.path(
        'M48 26c15 0 24 8 24 21 0 9-3 15-7 20-4 7-9 11-17 11s-13-4-17-11c-4-5-7-11-7-20 0-13 9-21 24-21Z',
        a,
      ) +
      pen.path(scallop(48, 27, 25, 13, 13), b) +
      pen.path(scallop(48, 64, 17, 13, 11), c, '', NO_OUTLINE) +
      eyes(pen, 36, 46, { radius: 4.1, ...irisOn(a) }) +
      dogMouth(pen, true),
  }),
});

export const PortugueseWaterDogIcon = createBreedIcon(
  portugueseWaterDog,
  'PortugueseWaterDogIcon',
);
