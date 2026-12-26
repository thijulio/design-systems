import { WHITE } from '../_art/color';
import { DOG_HEAD_SOFT, dogBody, dogMouth, foldedEar } from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

/** The white dog of no breed with a patch over one eye. */
export const patchedDog = defineBreed({
  name: 'patched-dog',
  species: 'dog',
  backdrop: '#f6dfa0',
  coats: {
    black: ['#44424a', '#323038'],
    caramel: ['#d99a55', '#b8743a'],
    brown: ['#8f6246', '#6c4631'],
    gray: ['#969da5', '#767d86'],
  },
  draw: (pen, [a, b]) => ({
    body:
      dogBody(pen, '#efe6d6') +
      pen.path('M19 92c0-9 5-16 13-20 5 5 7 12 6 20Z', b),
    head:
      pen.path(DOG_HEAD_SOFT, WHITE) +
      pen.clip(
        DOG_HEAD_SOFT,
        pen.path(
          'M20 14h24c2 9 1 16-1 23-1 8-5 14-11 15-5 1-9-1-13-4Z',
          a,
          '',
          NO_OUTLINE,
        ),
      ) +
      pen.rim(DOG_HEAD_SOFT) +
      ears(foldedEar(pen, b)) +
      eyes(pen, 36, 43.5) +
      dogMouth(pen, true),
  }),
});

export const PatchedDogIcon = createBreedIcon(patchedDog, 'PatchedDogIcon');
