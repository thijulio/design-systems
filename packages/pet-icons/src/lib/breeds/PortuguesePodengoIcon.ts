import { INK } from '../_art/color';
import { dogBody, dogMouth } from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 24c15 0 25 8 25 21 0 8-5 13-9 18-5 8-9 14-16 14s-11-6-16-14c-4-5-9-10-9-18 0-13 10-21 25-21Z';

export const portuguesePodengo = defineBreed({
  name: 'portuguese-podengo',
  species: 'dog',
  backdrop: '#cfe0ea',
  coats: {
    fawn: ['#d9a05c', '#b97f3f', '#fff7ea'],
    yellow: ['#ebc88a', '#d2a962', '#fffaf0'],
    black: ['#47444a', '#333036', '#f7efe2'],
  },
  draw: (pen, [a, b, w]) => ({
    body: dogBody(pen, b, w),
    head:
      ears(
        pen.path(
          'M24 45C14 33 9 18 11 6c.4-2.5 3-3.3 5-1.8C28 13 37 21 41 30Z',
          b,
        ) +
          pen.path(
            'M24 36C18 28 14.5 18 15 10.5 24 17 31 23 35 30Z',
            '#efb9a4',
          ),
      ) +
      pen.path(HEAD, a) +
      pen.path(
        'M48 24c3 0 3.5 7 4 13 .5 5 3 9 6 14 4 8-1 26-10 26S34 59 38 51c3-5 5.5-9 6-14 .5-6 1-13 4-13Z',
        w,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(HEAD) +
      eyes(pen, 35.5, 45, { iris: '#b57a3e', radius: 3.9 }) +
      dogMouth(pen, true, { nose: a === '#47444a' ? INK : '#6b4336' }),
  }),
});

export const PortuguesePodengoIcon = createBreedIcon(
  portuguesePodengo,
  'PortuguesePodengoIcon',
);
