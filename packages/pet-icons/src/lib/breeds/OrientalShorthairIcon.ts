import { catMouth, whiskers } from '../_art/cat';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { shiftY, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 28c14 0 22 7 22 18 0 9-7 15-11 22-3 6-6 9-11 9s-8-3-11-9c-4-7-11-13-11-22 0-11 8-18 22-18Z';

export const orientalShorthair = defineBreed({
  name: 'oriental-shorthair',
  species: 'cat',
  backdrop: '#f6dfa0',
  coats: {
    black: ['#434149', '#302e35', '#55535c'],
    chocolate: ['#7b5341', '#5d3c2e', '#92695a'],
    blue: ['#909aa7', '#747e8b', '#a8b1bb'],
    red: ['#de8f52', '#c07236', '#efb184'],
    cream: ['#f2dab2', '#dab985', '#fbebd0'],
    white: ['#fffdf8', '#e8dfd1', '#ffffff'],
    lilac: ['#cdb8b2', '#b09a94', '#e2d3ce'],
  },
  draw: (pen, [a, b, c]) => ({
    body: pen.path('M26 92c0-14 8-25 22-25s22 11 22 25Z', b),
    head:
      ears(
        pen.path('M29 50C17 41 7 27 4 13c-.5-2.6 2-4 4.2-2.7L45 31Z', b) +
          pen.path('M27 42C18 34 12 26 9.5 17L35 31.5Z', '#eab0a2'),
      ) +
      pen.path(HEAD, a) +
      pen.path(
        'M48 55c5 0 8 3 8 8 0 7-3 13-8 13s-8-6-8-13c0-5 3-8 8-8Z',
        c,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(HEAD) +
      eyes(pen, 36.5, 48, { iris: '#7fb45f', radius: 4.3, slit: 0.45 }) +
      shiftY(4, catMouth(pen)) +
      pen.detail(shiftY(3, whiskers(pen, '#fffaf1cc'))),
  }),
});

export const OrientalShorthairIcon = createBreedIcon(
  orientalShorthair,
  'OrientalShorthairIcon',
);
