import { NO_OUTLINE } from '../_art/pen';
import { dogMouth } from '../_art/dog';
import { ears, mirror } from '../_art/shapes';
import { eyes, irisOn } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const rottweiler = defineBreed({
  name: 'rottweiler',
  species: 'dog',
  backdrop: '#f6dfa0',
  coats: { classic: ['#3a3536', '#292526', '#c07a3e'] },
  draw: (pen, [a, b, t]) => ({
    body:
      pen.path('M11 92c0-15 14-24 37-24s37 9 37 24Z', b) +
      mirror(pen.ellipse(38, 86, 7, 4.5, t, '', NO_OUTLINE)),
    head:
      pen.path(
        'M48 19c19 0 30 10 30 26 0 18-12 32-30 32S18 63 18 45c0-16 11-26 30-26Z',
        a,
      ) +
      pen.path(
        'M48 58c4-7 13-9.5 18-5.5 5.5 5 4 13-1 18-4 4-10.5 6.5-17 6.5s-13-2.5-17-6.5c-5-5-6.5-13-1-18 5-4 14-1.5 18 5.5Z',
        t,
        '',
        NO_OUTLINE,
      ) +
      pen.path(
        'M41 42h14l2.5 14c-1.5 4-5 6-9.5 6s-8-2-9.5-6Z',
        a,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(
        'M48 19c19 0 30 10 30 26 0 18-12 32-30 32S18 63 18 45c0-16 11-26 30-26Z',
      ) +
      mirror(pen.ellipse(36.5, 34.5, 3.4, 2.3, t, '', NO_OUTLINE)) +
      ears(
        pen.path(
          'M31 20.5C22 16 13 20.5 11.5 30c-1.3 8 1 15.5 5.5 18.5 4-1 7-4.5 9.5-9.5 2.5-4.5 6-8 8.5-12 1.2-2.3-1-5-4-6.5Z',
          b,
        ),
      ) +
      eyes(pen, 34.5, 44, irisOn(a)) +
      dogMouth(pen, true),
  }),
});

export const RottweilerIcon = createBreedIcon(rottweiler, 'RottweilerIcon');
