import { dogBody, dogMouth } from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 18c14 0 23 9 23 24 0 8-3 13-6 19-4 9-9 16-17 16s-13-7-17-16c-3-6-6-11-6-19 0-15 9-24 23-24Z';

export const weimaraner = defineBreed({
  name: 'weimaraner',
  species: 'dog',
  backdrop: '#f6dfa0',
  coats: { gray: ['#a89f99', '#8b827d', '#c3bbb5'] },
  draw: (pen, [a, b, c]) => ({
    body: dogBody(pen, b, a),
    head:
      pen.path(HEAD, a) +
      pen.path(
        'M48 48c7 0 11 3 12 9 1 9-4 20-12 20s-13-11-12-20c1-6 5-9 12-9Z',
        c,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(HEAD) +
      ears(
        pen.path(
          'M35 22C25 15 14 21 11 35c-2.5 12-1 25 4 31 2 2.2 5 1.5 6-1C23.5 56 26 44 33 33c3-4.5 5-9 2-11Z',
          b,
        ),
      ) +
      eyes(pen, 36, 44.5, { iris: '#d9b36a', radius: 4 }) +
      dogMouth(pen, false, { nose: '#6d5a56', line: '#4a3f3c' }),
  }),
});

export const WeimaranerIcon = createBreedIcon(weimaraner, 'WeimaranerIcon');
