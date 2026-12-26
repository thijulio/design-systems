import { dogBody, dogMouth } from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 18c14 0 24 9 24 24 0 8-3 13-6 19-4 9-9 16-18 16s-14-7-18-16c-3-6-6-11-6-19 0-15 10-24 24-24Z';

export const vizsla = defineBreed({
  name: 'vizsla',
  species: 'dog',
  backdrop: '#f6dfa0',
  coats: { red: ['#b9703d', '#985428', '#cf8f5c'] },
  draw: (pen, [a, b, c]) => ({
    body: dogBody(pen, b, a),
    head:
      pen.path(HEAD, a) +
      pen.path(
        'M48 49c7 0 11 3 12 9 1 9-4 19-12 19s-13-10-12-19c1-6 5-9 12-9Z',
        c,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(HEAD) +
      ears(
        pen.path(
          'M34 22C23 16 13 25 11 39c-1.5 12 1 23 6 27 2.5 1.8 5 .3 5.5-2.5C24 54 27 44 33 34c3-5 5-9.5 1-12Z',
          b,
        ),
      ) +
      eyes(pen, 35.5, 45, { iris: '#c98a45', radius: 4.2 }) +
      dogMouth(pen, true, { nose: '#96594a', line: '#5e2f1d' }),
  }),
});

export const VizslaIcon = createBreedIcon(vizsla, 'VizslaIcon');
