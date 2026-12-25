import {
  CAT_EAR,
  CAT_EAR_INNER,
  CAT_HEAD,
  catBody,
  catMouth,
  whiskers,
} from '../_art/cat';
import { ears } from '../_art/shapes';
import { eyes } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const bombay = defineBreed({
  name: 'bombay',
  species: 'cat',
  backdrop: '#f0b9a6',
  coats: { black: ['#33343c', '#22232a', '#42444d'] },
  draw: (pen, [a, b, c]) => ({
    body: catBody(pen, b, a),
    head:
      ears(pen.path(CAT_EAR, b) + pen.path(CAT_EAR_INNER, '#5b5058')) +
      pen.path(CAT_HEAD, a) +
      pen.detail(
        pen.path(
          'M30 31c5-3.5 11-4.5 17-4.5-7 1.5-13 4-18 9-1.7 1.6-3-2.7 1-4.5Z',
          c,
        ),
      ) +
      eyes(pen, 33.5, 49, { iris: '#f2b632', radius: 5.2, slit: 0.5 }) +
      catMouth(pen, { muzzle: c, nose: '#17171b', line: '#15151a' }) +
      whiskers(pen, '#ffffff88'),
  }),
});

export const BombayIcon = createBreedIcon(bombay, 'BombayIcon');
