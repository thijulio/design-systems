import { INK, dimWhite } from '../_art/color';
import { dogNose } from '../_art/dog';
import { eyes, irisOn } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { shiftY, mirror, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 18c14 0 23 9 23 23 0 8-1 13-1 20 0 12-9 19-22 19s-22-7-22-19c0-7-1-12-1-20 0-14 9-23 23-23Z';

export const bullTerrier = defineBreed({
  name: 'bull-terrier',
  species: 'dog',
  backdrop: '#f4c9bd',
  coats: {
    white: ['#fffaf1', '#e8dccb', '#ffffff'],
    brindle: ['#6a5040', '#4b382d', '#fff7ea'],
    red: ['#c27a45', '#a15d2f', '#fff7ea'],
    black: ['#434046', '#2f2d32', '#fff7ea'],
    fawn: ['#dbae76', '#bb8b52', '#fff7ea'],
  },
  draw: (pen, [a, b, w]) => ({
    body:
      pen.path('M15 92c0-15 12-23 33-23s33 8 33 23Z', b) +
      pen.path(
        'M33 92c1-12 6-19 15-19s14 7 15 19Z',
        dimWhite(w),
        '',
        NO_OUTLINE,
      ),
    head:
      ears(
        pen.path(
          'M26 33c-4-8-5-17-3-24 .7-2.3 3.3-2.8 5-1.2C34 13 38 18 40 25Z',
          b,
        ) + pen.path('M28 26c-2-5-2.5-9-2-13C30 16 33 19.5 35 24Z', '#f1b9a8'),
      ) +
      pen.path(HEAD, a) +
      pen.path(
        'M48 19c4 0 5 8 6 16 1 9 11 14 11 26 0 11-7 18-17 18s-17-7-17-18c0-12 10-17 11-26 1-8 2-16 6-16Z',
        w,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(HEAD) +
      eyes(pen, 36, 42, { radius: 3.3, ...irisOn(a) }) +
      shiftY(
        5,
        mirror(pen.stroke('M48 61v3c0 4-8 5-12 1', INK, 1.9)) + dogNose(pen),
      ),
  }),
});

export const BullTerrierIcon = createBreedIcon(bullTerrier, 'BullTerrierIcon');
