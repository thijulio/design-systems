import { dimWhite } from '../_art/color';
import { catMouth } from '../_art/cat';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { shiftY, ears, scallop } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 24c21 0 32 10 32 25l5 7-6 1 1 7-7-1c-5 9-14 15-25 15s-20-6-25-15l-7 1 1-7-6-1 5-7c0-15 11-25 32-25Z';

export const himalayan = defineBreed({
  name: 'himalayan',
  species: 'cat',
  backdrop: '#f4c9bd',
  coats: {
    seal: ['#f3e6cf', '#e0cba9', '#5a4338'],
    blue: ['#eef0f0', '#d3d8dc', '#7c8896'],
    chocolate: ['#f6ebda', '#e4d2b8', '#8a6049'],
    red: ['#fdf1de', '#edd6b4', '#dd9157'],
    lilac: ['#f7f0ea', '#e3d6ce', '#b6a19d'],
  },
  draw: (pen, [a, b, p]) => ({
    body:
      pen.path(scallop(48, 91, 37, 22, 15), b) +
      pen.path(scallop(48, 88, 21, 14, 11), dimWhite(a), '', NO_OUTLINE),
    head:
      ears(
        pen.path('M20 42c-3-8-2-16 .8-21 .9-1.6 2.8-2 4.2-.8L42 29Z', p) +
          pen.path('M25 35c-1-4-.8-8 0-11L34 30Z', '#e3ab9b'),
      ) +
      pen.path(HEAD, a) +
      pen.path(
        'M48 37c8 0 12 5 15 12 3 9-3 20-15 20s-18-11-15-20c3-7 7-12 15-12Z',
        p,
        'opacity=".85"',
        NO_OUTLINE,
      ) +
      pen.rim(HEAD) +
      eyes(pen, 32.5, 49, { iris: '#6fa9d8', radius: 5.6, slit: 0.62 }) +
      shiftY(-4, catMouth(pen, { nose: '#c98a7e' })),
  }),
});

export const HimalayanIcon = createBreedIcon(himalayan, 'HimalayanIcon');
