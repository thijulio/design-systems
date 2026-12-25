import {
  CAT_EAR,
  CAT_EAR_INNER,
  CAT_HEAD,
  catBody,
  catMouth,
  whiskers,
} from '../_art/cat';
import { WHITE } from '../_art/color';
import { ears } from '../_art/shapes';
import { eyes } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const calico = defineBreed({
  name: 'calico',
  species: 'cat',
  backdrop: '#cddfe6',
  coats: { classic: ['#ec9a56', '#3d3a40'], dilute: ['#f3cfa4', '#9aa5b2'] },
  draw: (pen, [o, k]) => ({
    body:
      catBody(pen, '#f1e8da', WHITE) +
      pen.path('M17 92c0-9 4-15 10-19 6 3 9 10 8 19Z', o) +
      pen.path('M79 92c0-8-3-14-8-17-5 2-8 9-7 17Z', k),
    head:
      ears(
        pen.path(CAT_EAR, o) + pen.path(CAT_EAR_INNER, '#f4b9a4'),
        pen.path(CAT_EAR, k) + pen.path(CAT_EAR_INNER, '#e2a099'),
      ) +
      pen.path(CAT_HEAD, WHITE) +
      pen.clip(
        CAT_HEAD,
        pen.path('M14 20h32c2 9-1 16-6 21-4 5-3 11-8 14-6 3-12 1-18-1Z', o) +
          pen.path('M84 20H53c-3 8 0 13 5 18 4 5 2 11 7 15 6 4 13 2 19 0Z', k),
      ) +
      pen.rim(CAT_HEAD) +
      eyes(pen, 34, 49, { iris: '#9dbf62', radius: 4.7, slit: 0.55 }) +
      catMouth(pen, { muzzle: '#fff' }) +
      whiskers(pen, '#cfc3b1'),
  }),
});

export const CalicoIcon = createBreedIcon(calico, 'CalicoIcon');
