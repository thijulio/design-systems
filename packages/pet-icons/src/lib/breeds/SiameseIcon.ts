import { NO_OUTLINE } from '../_art/pen';
import { catMouth, whiskers } from '../_art/cat';
import { ears } from '../_art/shapes';
import { eyes } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const siamese = defineBreed({
  name: 'siamese',
  species: 'cat',
  backdrop: '#f7d3c4',
  coats: {
    seal: ['#f6ead9', '#e3d0b6', '#5c4438', '#7a5b4b'],
    blue: ['#f1eff0', '#d9d8dd', '#6d7788', '#8b95a5'],
    lilac: ['#faf0ea', '#ead9d1', '#b59a99', '#cbb3b0'],
    chocolate: ['#f8ede0', '#e8d7c2', '#94694f', '#ae8468'],
    red: ['#fbf0e2', '#eedabf', '#dc9459', '#ebb688'],
  },
  draw: (pen, [a, b, k, l]) => ({
    body:
      pen.path('M22 92c0-15 10-24 26-24s26 9 26 24Z', b) +
      pen.path('M37 92c0-12 3-20 11-20s11 8 11 20Z', a, '', NO_OUTLINE),
    head:
      ears(
        pen.path(
          'M22 48C15 36 13 21 14.5 11c.4-2.6 3.2-3.5 5.2-1.9C29 16 38 23 44 30Z',
          k,
        ) +
          pen.path(
            'M22 36c-2.5-6.5-3.3-13-2.8-19C25 21.5 31 26.5 35 31Z',
            '#d9a596',
          ),
      ) +
      pen.path(
        'M48 25c16 0 27 9 27 22 0 9-6 14-11 19-4.5 5-9 9-16 9s-11.5-4-16-9c-5-5-11-10-11-19 0-13 11-22 27-22Z',
        a,
      ) +
      pen.path(
        'M48 33c5 0 6 5 9 8 5 5 10 7 9 14-1 9-8 20-18 20S31 64 30 55c-1-7 4-9 9-14 3-3 4-8 9-8Z',
        pen.visible(l),
        '',
        NO_OUTLINE,
      ) +
      pen.path(
        'M48 45c6 0 9 5 11 11 2 9-3 19-11 19s-13-10-11-19c2-6 5-11 11-11Z',
        k,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(
        'M48 25c16 0 27 9 27 22 0 9-6 14-11 19-4.5 5-9 9-16 9s-11.5-4-16-9c-5-5-11-10-11-19 0-13 11-22 27-22Z',
      ) +
      eyes(pen, 34.5, 47.5, { iris: '#63b4ea', radius: 4.6, slit: 0.5 }) +
      catMouth(pen, { nose: '#2f2420', line: '#241a16' }) +
      whiskers(pen, '#ffffffcc'),
  }),
});

export const SiameseIcon = createBreedIcon(siamese, 'SiameseIcon');
