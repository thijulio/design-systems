import { NO_OUTLINE } from '../_art/pen';
import { catMouth, whiskers } from '../_art/cat';
import { ears } from '../_art/shapes';
import { eyes } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const russianBlue = defineBreed({
  name: 'russian-blue',
  species: 'cat',
  backdrop: '#f6dfa0',
  coats: { blue: ['#8593a6', '#6b788b', '#a3afbf'] },
  draw: (pen, [a, b, c]) => ({
    body:
      pen.path('M21 92c0-15 10-24 27-24s27 9 27 24Z', b) +
      pen.path('M37 92c0-12 3-20 11-20s11 8 11 20Z', a, '', NO_OUTLINE),
    head:
      ears(
        pen.path(
          'M21 46C17 35 17 22 19.5 13c.7-2.6 3.5-3.2 5.4-1.5L44.5 28Z',
          b,
        ) + pen.path('M24.5 36c-1.3-6-1-12 0-17L36.5 30Z', '#d9b3b4'),
      ) +
      pen.path(
        'M48 25c17 0 28 9 28 23 0 9-5.5 14.5-11 19-5 5-10 8-17 8s-12-3-17-8c-5.5-4.5-11-10-11-19 0-14 11-23 28-23Z',
        a,
      ) +
      eyes(pen, 34, 48.5, { iris: '#5fc48a', radius: 5, slit: 0.5 }) +
      catMouth(pen, { muzzle: c, nose: '#5a5566' }) +
      whiskers(pen, '#ffffffcc'),
  }),
});

export const RussianBlueIcon = createBreedIcon(russianBlue, 'RussianBlueIcon');
