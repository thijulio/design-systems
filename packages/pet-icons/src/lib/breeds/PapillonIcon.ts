import { WHITE } from '../_art/color';
import { dogBody, dogMouth } from '../_art/dog';
import { eyes, irisOn } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 24c16 0 25 9 25 22 0 8-5 13-10 18-4 7-8 12-15 12s-11-5-15-12c-5-5-10-10-10-18 0-13 9-22 25-22Z';

export const papillon = defineBreed({
  name: 'papillon',
  species: 'dog',
  backdrop: '#cfe3e0',
  coats: {
    red: ['#cb7a43', '#aa5e2d'],
    black: ['#434046', '#2f2d32'],
    brown: ['#8a6147', '#694733'],
    lemon: ['#ecc182', '#d5a25b'],
  },
  draw: (pen, [a, b]) => ({
    body: dogBody(pen, '#eee2d0', WHITE),
    head:
      ears(
        pen.path(
          'M31 45C18 46 6 38 3 26c-1.5-6 0-13 3-17l3 4 3-5 4 5 4-3c8 5 15 14 19 23Z',
          b,
        ) +
          pen.path(
            'M29 38C19 37 12 31 10 23c-.6-3 0-5.5 1-7 8 3 15 9 21 17Z',
            '#efb9a4',
          ),
      ) +
      pen.path(HEAD, a) +
      pen.path(
        'M48 24c5 0 6 6 6.5 11 .5 6 3 9 6 14 4 8-2 27-12.5 27S31.5 57 35.5 49c3-5 5.5-8 6-14 .5-5 1.5-11 6.5-11Z',
        WHITE,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(HEAD) +
      eyes(pen, 35, 45, { radius: 4.5, ...irisOn(a) }) +
      dogMouth(pen, false),
  }),
});

export const PapillonIcon = createBreedIcon(papillon, 'PapillonIcon');
