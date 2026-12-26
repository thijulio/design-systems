import {
  CAT_EAR,
  CAT_EAR_INNER,
  CAT_HEAD,
  catBody,
  catMouth,
  whiskers,
} from '../_art/cat';
import { WHITE } from '../_art/color';
import { eyes } from '../_art/features';
import { ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

/** The white cat of no breed with patches of one colour. */
export const patchedCat = defineBreed({
  name: 'patched-cat',
  species: 'cat',
  backdrop: '#d9d3ea',
  coats: {
    black: ['#42414a'],
    gray: ['#8f99a4'],
    orange: ['#e8985a'],
    brown: ['#8a6549'],
    cream: ['#efcf9f'],
  },
  draw: (pen, [k]) => ({
    body:
      catBody(pen, '#f1e8da', WHITE) +
      pen.path('M17 92c0-9 4-15 10-19 6 3 9 10 8 19Z', k),
    head:
      ears(pen.path(CAT_EAR, k) + pen.path(CAT_EAR_INNER, '#f0b3a4')) +
      pen.path(CAT_HEAD, WHITE) +
      pen.clip(
        CAT_HEAD,
        pen.path('M14 20h29c2 7 0 13-5 18-4 4-5 8-9 10-5 2-10 1-15-1Z', k) +
          pen.path('M84 20H57c-2 6 1 11 5 15 4 4 5 9 9 12 5 3 9 2 13 0Z', k),
      ) +
      pen.rim(CAT_HEAD) +
      eyes(pen, 34, 50, { iris: '#9dbf62', radius: 4.7, slit: 0.55 }) +
      catMouth(pen, { muzzle: '#fff' }) +
      whiskers(pen, '#cfc3b1'),
  }),
});

export const PatchedCatIcon = createBreedIcon(patchedCat, 'PatchedCatIcon');
