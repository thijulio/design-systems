import { CAT_EAR, CAT_EAR_INNER, catMouth, whiskers } from '../_art/cat';
import { dimWhite } from '../_art/color';
import { bib, eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const birman = defineBreed({
  name: 'birman',
  species: 'cat',
  backdrop: '#d9d3ea',
  coats: {
    seal: ['#f8eedd', '#e6d5b9', '#5f4639', '#7c5d4c'],
    blue: ['#f3f0ec', '#dcd9d8', '#75808f', '#929dab'],
    chocolate: ['#f8ede0', '#e8d7c2', '#94694f', '#ae8468'],
    lilac: ['#faf0ea', '#ead9d1', '#b59a99', '#cbb3b0'],
    red: ['#fbf0e2', '#eedabf', '#dc9459', '#ebb688'],
  },
  draw: (pen, [a, b, k, l]) => ({
    body:
      pen.path('M15 92c0-15 13-24 33-24s33 9 33 24Z', b) +
      bib(
        pen,
        'M25 74l6 5 4-3 5 7 8-4 8 4 5-7 4 3 6-5',
        'c3 6 3 12 2 18H23c-1-6-1-12 2-18Z',
        dimWhite('#fffdf8'),
      ) +
      pen.path(
        'M29 92c0-5 3-7.5 7-7.5s7 2.5 7 7.5ZM53 92c0-5 3-7.5 7-7.5s7 2.5 7 7.5Z',
        '#ffffff',
      ),
    head:
      ears(pen.path(CAT_EAR, k) + pen.path(CAT_EAR_INNER, '#dfb0a2')) +
      pen.path(
        'M48 25c18 0 30 9 30 24l5 8h-5l1 7-7-1C67 71 59 76 48 76S29 71 24 63l-7 1 1-7h-5l5-8c0-15 12-24 30-24Z',
        a,
      ) +
      pen.path(
        'M48 31c5 0 8 4 13 8 7 4 9 10 8 17-2 10-11 16-21 16s-19-6-21-16c-1-7 1-13 8-17 5-4 8-8 13-8Z',
        l,
        '',
        NO_OUTLINE,
      ) +
      pen.path(
        'M48 42c4 0 6 5 9 10 3 4 4 7 3 11-2 6-7 9-12 9s-10-3-12-9c-1-4 0-7 3-11 3-5 5-10 9-10Z',
        k,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(
        'M48 25c18 0 30 9 30 24l5 8h-5l1 7-7-1C67 71 59 76 48 76S29 71 24 63l-7 1 1-7h-5l5-8c0-15 12-24 30-24Z',
      ) +
      eyes(pen, 34, 49, { iris: '#4f9fe0', radius: 5, slit: 0.55 }) +
      catMouth(pen, { nose: '#3a2b26', line: '#241b18' }) +
      pen.detail(whiskers(pen, '#ffffffdd')),
  }),
});

export const BirmanIcon = createBreedIcon(birman, 'BirmanIcon');
