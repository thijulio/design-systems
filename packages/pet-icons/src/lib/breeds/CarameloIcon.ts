import {
  DOG_HEAD_SOFT,
  brows,
  dogBody,
  dogMouth,
  foldedEar,
} from '../_art/dog';
import { NO_OUTLINE } from '../_art/pen';
import { ears } from '../_art/shapes';
import { eyes, irisOn } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const caramelo = defineBreed({
  name: 'caramelo',
  species: 'dog',
  backdrop: '#cfe3d6',
  coats: {
    caramel: ['#d99a55', '#b8743a', '#f3d3a2'],
    black: ['#4a4442', '#332e2d', '#a48f7e'],
    white: ['#f6efe2', '#d8b98f', '#fffaf1'],
    brown: ['#94684a', '#704a32', '#d9b797'],
    cream: ['#efd6aa', '#d3b078', '#fbeed3'],
    gray: ['#9aa0a7', '#787f87', '#dcdfe2'],
    brindle: ['#7d6049', '#5b4433', '#d3b394'],
    'black-and-tan': ['#4a4442', '#332e2d', '#c98d55'],
  },
  draw: (pen, [a, b, c]) => ({
    body: dogBody(pen, b, c),
    head:
      pen.path(DOG_HEAD_SOFT, a) +
      pen.path(
        'M48 47c7 0 9.5 4 12.5 9 4.5 9-2 21-12.5 21S31 65 35.5 56c3-5 5.5-9 12.5-9Z',
        c,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(DOG_HEAD_SOFT) +
      ears(foldedEar(pen, b)) +
      eyes(pen, 36, 43.5, irisOn(a)) +
      pen.detail(brows(pen, b)) +
      dogMouth(pen, true),
  }),
});

export const CarameloIcon = createBreedIcon(caramelo, 'CarameloIcon');
