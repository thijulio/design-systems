import { NO_OUTLINE } from '../_art/pen';
import { dogMouth } from '../_art/dog';
import { ears, mirror, shiftY } from '../_art/shapes';
import { eyes } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const pug = defineBreed({
  name: 'pug',
  species: 'dog',
  backdrop: '#cddfe6',
  coats: {
    apricot: ['#ecc994', '#3a322e', '#d6ac72'],
    black: ['#4b484a', '#29272a', '#363436'],
  },
  draw: (pen, [a, m, k]) => ({
    body:
      pen.path('M15 92c0-14 13-22 33-22s33 8 33 22Z', k) +
      pen.path('M31 92c1-11 7-17 17-17s16 6 17 17Z', a, '', NO_OUTLINE),
    head:
      pen.path(
        'M48 21c20 0 32 10 32 27 0 18-13 29-32 29S16 66 16 48c0-17 12-27 32-27Z',
        a,
      ) +
      mirror(pen.ellipse(32, 48, 8.3, 8, m, '', NO_OUTLINE)) +
      pen.path(
        'M48 45c12 0 20 7.5 20 16.5C68 71 59 77 48 77s-20-6-20-15.5C28 52.5 36 45 48 45Z',
        m,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(
        'M48 21c20 0 32 10 32 27 0 18-13 29-32 29S16 66 16 48c0-17 12-27 32-27Z',
      ) +
      ears(
        pen.path(
          'M20 24c5-6 15-7 20-2.5C39 31 32 40 23 44.5 16.5 40 15 31 20 24Z',
          m,
        ),
      ) +
      pen.stroke('M41 31c4-2.5 10-2.5 14 0', k, 2) +
      pen.stroke('M39.5 36.5c5-3 12-3 17 0', k, 2) +
      pen.stroke('M40 47.5c4-3.5 12-3.5 16 0', a, 1.8, 'opacity=".55"') +
      eyes(pen, 32.5, 47.5, { radius: 4.9, iris: '#7a4a2c', slit: 0.78 }) +
      shiftY(-1, dogMouth(pen, true, { nose: '#141010', line: '#141010' })),
  }),
});

export const PugIcon = createBreedIcon(pug, 'PugIcon');
