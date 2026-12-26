import { FLAT, NO_OUTLINE } from '../_art/pen';
import { bib, eyes } from '../_art/features';
import { catMouth, whiskers } from '../_art/cat';
import { dimWhite } from '../_art/color';
import { ears, mirror, shiftY } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const maineCoon = defineBreed({
  name: 'maine-coon',
  species: 'cat',
  backdrop: '#d8e4cf',
  coats: {
    brown: ['#ad8157', '#8a6240', '#523622', '#f2ddbd'],
    silver: ['#b9bfc5', '#98a0a8', '#545c66', '#f8f8f5'],
    red: ['#e59556', '#cd7a3b', '#a65824', '#fdeacb'],
    black: ['#4b4a52', '#36353c', '#2a292f', '#77747d'],
    blue: ['#98a3af', '#7c8894', '#5b6672', '#dde2e7'],
    cream: ['#f1d9b2', '#dcb986', '#c0935c', '#fff4df'],
    white: ['#fffdf8', '#e6ddcf', '#ece4d8', '#ffffff'],
    tortie: ['#5f493e', '#46362f', '#d08a4c', '#ecd0ac'],
  },
  draw: (pen, [a, b, s, w]) => ({
    body:
      pen.path('M15 92c0-15 13-24 33-24s33 9 33 24Z', b) +
      bib(
        pen,
        'M26 75.5l4 4 5-3 5 7 8-4 8 4 5-7 5 3 4-4',
        'c3 6 3 11 2 16.5H24c-1-5.5-1-10.5 2-16.5Z',
        dimWhite(w),
      ),
    head:
      ears(
        pen.path(
          'M20 46C16 33 15.5 19 17.5 9.5c.6-2.6 3.6-3.3 5.3-1.3L44 29Z',
          b,
        ) +
          pen.path(
            'M17 13.5C16.8 9.5 16 5.5 14.8 2 18.2 4 21.2 7 23.2 10.2 20.8 9.8 18.6 11 17 13.5Z',
            s,
            '',
            FLAT,
          ) +
          pen.path('M23.5 37c-1.6-7.5-2-14-1.3-20L36 30Z', '#efc0a4') +
          pen.detail(pen.stroke('M25 33l3-7M29 32l1.5-5', w, 1.5)),
      ) +
      pen.path(
        'M48 25c17 0 28 9 29 23l6 9-6 0 2 8-7-1C67 73 59 77 48 77S29 73 24 64l-7 1 2-8-6 0 6-9c1-14 12-23 29-23Z',
        a,
      ) +
      pen.clip(
        'M48 25c17 0 28 9 29 23l6 9-6 0 2 8-7-1C67 73 59 77 48 77S29 73 24 64l-7 1 2-8-6 0 6-9c1-14 12-23 29-23Z',
        mirror(
          pen.path(
            'M32 40c1-7 4-11 7-15l4 0c-1 6 1 9 5 13v6c-5-3-8-6-9-10-2 2-4 4-7 6Z',
            s,
            '',
            FLAT,
          ) +
            pen.detail(
              pen.path(
                'M12 50l14 3c1.2.3 1 2-.2 2L12 56ZM14 62l12-2c1.2-.1 1.5 1.5.3 1.9L16 67Z',
                s,
                '',
                FLAT,
              ),
            ),
        ),
      ) +
      pen.path(
        'M48 51c9 0 14 6 14 14 0 7-6 12-14 12s-14-5-14-12c0-8 5-14 14-14Z',
        w,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(
        'M48 25c17 0 28 9 29 23l6 9-6 0 2 8-7-1C67 73 59 77 48 77S29 73 24 64l-7 1 2-8-6 0 6-9c1-14 12-23 29-23Z',
      ) +
      eyes(pen, 34, 48.5, {
        iris: '#b9c552',
        radius: 4.7,
        slit: 0.5,
        ring: w,
      }) +
      shiftY(1, catMouth(pen, { nose: '#d98a78' })) +
      pen.detail(whiskers(pen, '#ffffffdd')),
  }),
});

export const MaineCoonIcon = createBreedIcon(maineCoon, 'MaineCoonIcon');
