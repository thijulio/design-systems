import { CAT_EAR, CAT_EAR_INNER, catMouth, whiskers } from '../_art/cat';
import { NO_OUTLINE } from '../_art/pen';
import { bib, eyes } from '../_art/features';
import { dimWhite } from '../_art/color';
import { ears, mirror } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const ragdoll = defineBreed({
  name: 'ragdoll',
  species: 'cat',
  backdrop: '#f4c9bd',
  coats: {
    blue: ['#f3efea', '#dcd7d3', '#8590a0'],
    seal: ['#f7ecdd', '#e4d3bb', '#6d5143'],
    chocolate: ['#f8ede0', '#e8d7c2', '#94694f'],
    lilac: ['#faf0ea', '#ead9d1', '#b59a99'],
    red: ['#fbf0e2', '#eedabf', '#dc9459'],
  },
  draw: (pen, [a, b, k]) => ({
    body:
      pen.path('M15 92c0-15 13-24 33-24s33 9 33 24Z', b) +
      bib(
        pen,
        'M27 74l5 5 5-3 5 7 6-3 6 3 5-7 5 3 5-5',
        'c3 6 3 12 2 18H25c-1-6-1-12 2-18Z',
        dimWhite('#fffdf8'),
      ),
    head:
      ears(pen.path(CAT_EAR, k) + pen.path(CAT_EAR_INNER, '#edc0b4')) +
      pen.path(
        'M48 25c18 0 30 9 30 24l5 8-5 0 1 7-7-1C67 71 59 76 48 76S29 71 24 63l-7 1 1-7-5 0 5-8c0-15 12-24 30-24Z',
        a,
      ) +
      mirror(
        pen.path(
          'M46 27C32 27 22 36 21 49c0 5 2 9 5 12 8 0 13-4 15-11 2-6 5-13 5-23Z',
          k,
          'opacity=".9"',
          NO_OUTLINE,
        ),
      ) +
      pen.path(
        'M48 33c3 9 7 14 12 20 6 9 0 23-12 23S30 62 36 53c5-6 9-11 12-20Z',
        '#fffdf8',
        '',
        NO_OUTLINE,
      ) +
      pen.rim(
        'M48 25c18 0 30 9 30 24l5 8-5 0 1 7-7-1C67 71 59 76 48 76S29 71 24 63l-7 1 1-7-5 0 5-8c0-15 12-24 30-24Z',
      ) +
      eyes(pen, 34, 49, { iris: '#58a9e6', radius: 4.9, slit: 0.55 }) +
      catMouth(pen, { nose: '#eeaaa0' }) +
      pen.detail(whiskers(pen, '#ffffffdd')),
  }),
});

export const RagdollIcon = createBreedIcon(ragdoll, 'RagdollIcon');
