import { dogBody, dogMouth } from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { mirror, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 18c13 0 22 9 22 23 0 9-3 14-6 20-4 9-8 17-16 17s-12-8-16-17c-3-6-6-11-6-20 0-14 9-23 22-23Z';

export const doberman = defineBreed({
  name: 'doberman',
  species: 'dog',
  backdrop: '#cfe3e0',
  coats: {
    'black-and-tan': ['#3a373d', '#29262b', '#c07a3f'],
    chocolate: ['#6f4632', '#523223', '#cf925c'],
    blue: ['#7c8591', '#606974', '#cd9a69'],
  },
  draw: (pen, [a, b, t]) => ({
    body:
      dogBody(pen, b) +
      mirror(pen.path('M46 92c0-7-3-12-9-14-4 2-5 8-3 14Z', t, '', NO_OUTLINE)),
    head:
      pen.path(HEAD, a) +
      mirror(pen.ellipse(36, 35.5, 3.2, 2.3, t, '', NO_OUTLINE)) +
      pen.path(
        'M48 62c4-6 9-7 13-5 1 8-4 20-13 20s-14-12-13-20c4-2 9-1 13 5Z',
        t,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(HEAD) +
      ears(
        pen.path(
          'M36 22C27 14 16 18 13 28c-2 8-1 17 2.5 24 1 2 3.3 1.8 4.3-.2C22.5 45 27 37 34 30c3-2.8 4.5-6 2-8Z',
          b,
        ),
      ) +
      eyes(pen, 36, 44, { iris: '#a8744a', radius: 3.8 }) +
      dogMouth(pen, false, { nose: '#171314' }),
  }),
});

export const DobermanIcon = createBreedIcon(doberman, 'DobermanIcon');
