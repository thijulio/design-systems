import { dimWhite } from '../_art/color';
import { dogMouth } from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { mirror, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 23c20 0 32 10 32 26 0 8-5 13-10 17-6 7-13 12-22 12s-16-5-22-12c-5-4-10-9-10-17 0-16 12-26 32-26Z';

export const akita = defineBreed({
  name: 'akita',
  species: 'dog',
  backdrop: '#cfe3e0',
  coats: {
    red: ['#d9874a', '#bb6930', '#fff3e0'],
    brindle: ['#7d6656', '#5d4a3e', '#efe3d2'],
    white: ['#fffaf1', '#e6dbca', '#ffffff'],
  },
  draw: (pen, [a, b, w]) => ({
    body:
      pen.path('M14 92c0-15 13-23 34-23s34 8 34 23Z', b) +
      pen.path(
        'M31 92c1-12 7-19 17-19s16 7 17 19Z',
        dimWhite(w),
        '',
        NO_OUTLINE,
      ),
    head:
      ears(
        pen.path('M17 42c-1-9 .5-18 5-24 1.5-2 4-2 5.7-.4L41 29Z', b) +
          pen.path('M22.5 35c0-5 .8-9.5 3-13L34 29.5Z', '#eab7a0'),
      ) +
      pen.path(HEAD, a) +
      mirror(
        pen.path(
          'M48 48c-5-1-9 0-13 3-6 4-13 4-18.5 0C17 64 28 78 48 78Z',
          w,
          '',
          NO_OUTLINE,
        ) + pen.ellipse(35.5, 36, 3.4, 2, w, '', NO_OUTLINE),
      ) +
      pen.rim(HEAD) +
      eyes(pen, 34, 44.5, { radius: 3.6 }) +
      dogMouth(pen, false),
  }),
});

export const AkitaIcon = createBreedIcon(akita, 'AkitaIcon');
