import { catMouth, whiskers } from '../_art/cat';
import { dimWhite } from '../_art/color';
import { bib, eyes } from '../_art/features';
import { FLAT, NO_OUTLINE } from '../_art/pen';
import { ears, mirror } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const norwegianForest = defineBreed({
  name: 'norwegian-forest',
  species: 'cat',
  backdrop: '#cfe3e0',
  coats: {
    brown: ['#a98460', '#836344', '#51392a', '#fbf1de'],
    silver: ['#bcc2c8', '#98a1aa', '#555e69', '#fbfaf6'],
    blue: ['#97a2ae', '#7a8693', '#5a6571', '#eef0f2'],
    black: ['#494850', '#35343b', '#29282e', '#fbf6ec'],
    red: ['#e39a5c', '#c97a3d', '#a3582a', '#fff1da'],
    cream: ['#f1dab5', '#dabb8a', '#bf9661', '#fff8ea'],
    white: ['#fffdf8', '#e6ddcf', '#ece4d8', '#ffffff'],
    tortie: ['#5f493e', '#46362f', '#d08a4c', '#f5dfc0'],
  },
  draw: (pen, [a, b, s, w]) => ({
    body:
      pen.path('M13 92c0-15 14-25 35-25s35 10 35 25Z', b) +
      bib(
        pen,
        'M22 72l6 5 4-3 5 7 4-3 7 5 7-5 4 3 5-7 4 3 6-5',
        'c3 6 4 13 3 20H19c-1-7 0-14 3-20Z',
        dimWhite(w),
      ),
    head:
      ears(
        pen.path(
          'M19 47C16.5 35 16.5 22 19 13.5c.8-2.7 3.5-3.2 5.5-1.2L45 30Z',
          b,
        ) +
          pen.path('M23.5 38c-1.2-7-1.2-13-.2-18L36.5 31Z', '#f0c4ae') +
          pen.detail(pen.stroke('M25 35l2.5-8M29.5 34l1-6', w, 1.6)),
      ) +
      pen.path(
        'M48 24c17 0 27 9 28 23l7 9.5-5.5.3 1.5 7.7-6.5-1C66.5 72 58 77 48 77s-18.5-5-24.5-13.5l-6.5 1 1.5-7.7-5.5-.3L20 47c1-14 11-23 28-23Z',
        a,
      ) +
      pen.clip(
        'M48 24c17 0 27 9 28 23l7 9.5-5.5.3 1.5 7.7-6.5-1C66.5 72 58 77 48 77s-18.5-5-24.5-13.5l-6.5 1 1.5-7.7-5.5-.3L20 47c1-14 11-23 28-23Z',
        mirror(
          pen.path(
            'M45.5 23l-1 12c-.2 1.4-2 1.4-2.3.1L39.5 24ZM35 25l2.5 9c.3 1.4-1.3 2-2.1.8L30 27ZM14 51l12 1.5c1.3.2 1.2 2 0 2.1L14 57Z',
            s,
            '',
            FLAT,
          ),
        ),
      ) +
      pen.path(
        'M48 41c4 0 5 5 8 10 5 4 8 8 7 14-1.5 8-8 12-15 12s-13.5-4-15-12c-1-6 2-10 7-14 3-5 4-10 8-10Z',
        w,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(
        'M48 24c17 0 27 9 28 23l7 9.5-5.5.3 1.5 7.7-6.5-1C66.5 72 58 77 48 77s-18.5-5-24.5-13.5l-6.5 1 1.5-7.7-5.5-.3L20 47c1-14 11-23 28-23Z',
      ) +
      eyes(pen, 34, 48.5, {
        iris: '#8fbf6a',
        radius: 4.7,
        slit: 0.5,
        ring: w,
      }) +
      catMouth(pen, { nose: '#dd9384' }) +
      pen.detail(whiskers(pen, '#ffffffdd')),
  }),
});

export const NorwegianForestIcon = createBreedIcon(
  norwegianForest,
  'NorwegianForestIcon',
);
