import { catBody, catMouth, whiskers } from '../_art/cat';
import { eyes } from '../_art/features';
import { ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const chartreux = defineBreed({
  name: 'chartreux',
  species: 'cat',
  backdrop: '#f6dfa0',
  coats: {
    blue: ['#8f9baa', '#75818f', '#a9b4c0'],
  },
  draw: (pen, [a, b, c]) => ({
    body: catBody(pen, b, a),
    head:
      ears(
        pen.path(
          'M22 43C19.5 33 20 23 22.5 15.5c.8-2.4 3.3-2.8 5-1L43 29Z',
          b,
        ) + pen.path('M26.5 35c-.8-5-.5-9.5.6-13.5L36.5 30Z', '#d7a9a4'),
      ) +
      pen.path(
        'M48 25c15 0 26 8 28 21 1 4 4 7 3.5 12C78.5 69 66 75 48 75S17.5 69 16.5 58c-.5-5 2.5-8 3.5-12 2-13 13-21 28-21Z',
        a,
      ) +
      eyes(pen, 34.5, 48, { iris: '#e2933a', radius: 5.2, slit: 0.6 }) +
      catMouth(pen, { muzzle: c, nose: '#5d6875' }) +
      pen.detail(whiskers(pen, '#ffffffdd')),
  }),
});

export const ChartreuxIcon = createBreedIcon(chartreux, 'ChartreuxIcon');
