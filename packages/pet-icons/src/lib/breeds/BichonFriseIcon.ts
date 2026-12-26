import { dogMouth } from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { shiftY, ears, scallop } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const bichonFrise = defineBreed({
  name: 'bichon-frise',
  species: 'dog',
  backdrop: '#cfe3e0',
  coats: { white: ['#fffdf8', '#e8dfd1', '#ffffff'] },
  draw: (pen, [a, b, w]) => ({
    body: pen.path(scallop(48, 90, 30, 19, 13), b),
    head:
      ears(pen.path(scallop(20, 50, 11, 16, 9), b)) +
      pen.path(scallop(48, 45, 33, 30, 17), a) +
      pen.path(scallop(48, 62, 17, 13, 11), w, '', NO_OUTLINE) +
      eyes(pen, 36, 46, { radius: 4.5 }) +
      shiftY(1, dogMouth(pen, true)),
  }),
});

export const BichonFriseIcon = createBreedIcon(bichonFrise, 'BichonFriseIcon');
