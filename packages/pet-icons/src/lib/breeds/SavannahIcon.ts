import { catMouth, tabbyStripes } from '../_art/cat';
import { eyes, spots } from '../_art/features';
import { shiftY, mirror, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 26c15 0 24 8 24 21 0 9-4 15-8 20-4 6-9 9-16 9s-12-3-16-9c-4-5-8-11-8-20 0-13 9-21 24-21Z';

export const savannah = defineBreed({
  name: 'savannah',
  species: 'cat',
  backdrop: '#f6dfa0',
  coats: {
    golden: ['#dda65c', '#bd843c', '#3d2d25', '#fbeacc'],
    silver: ['#c3c7cb', '#9ea4aa', '#3b3d43', '#f7f6f2'],
    black: ['#45434a', '#313036', '#232228', '#5d5b63'],
  },
  draw: (pen, [a, b, s, m]) => ({
    body:
      pen.path('M24 92c0-15 9-25 24-25s24 10 24 25Z', b) +
      mirror(
        spots(pen, s, [
          [33, 82, 2.6, 2],
          [40, 88, 2.4, 1.8],
          [41, 78, 2.2, 1.8],
        ]),
      ),
    head:
      ears(
        pen.path(
          'M26 42C18 31 15 17 17 5.5c.5-2.5 3-3.2 5-1.6C31 11 39 19 43 29Z',
          b,
        ) +
          pen.path('M27 34c-5-8-7-15.5-6.5-22.5C27 16 33 22 37 29Z', '#efc0a8'),
      ) +
      pen.path(HEAD, a) +
      pen.clip(HEAD, tabbyStripes(pen, s)) +
      mirror(
        spots(pen, s, [
          [33, 34, 2, 2.4],
          [29, 62, 2.2, 1.6],
          [33, 67, 1.8, 1.4],
        ]),
      ) +
      mirror(pen.stroke('M36 53c-1 4-2 7-4.5 10', s, 2.2)) +
      pen.rim(HEAD) +
      eyes(pen, 35, 47, { iris: '#d9a63f', radius: 4.6, slit: 0.5 }) +
      shiftY(2, catMouth(pen, { muzzle: m, nose: '#a5594b' })),
  }),
});

export const SavannahIcon = createBreedIcon(savannah, 'SavannahIcon');
