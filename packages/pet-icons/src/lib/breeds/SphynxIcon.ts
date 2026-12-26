import { catMouth } from '../_art/cat';
import { ears } from '../_art/shapes';
import { eyes } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const sphynx = defineBreed({
  name: 'sphynx',
  species: 'cat',
  backdrop: '#cfe0d2',
  coats: {
    pink: ['#f3c6b4', '#dfa592', '#f9dccf'],
    gray: ['#b7aeb1', '#978d92', '#cbc3c5'],
    bicolor: ['#f3c6b4', '#8b7f86', '#f9dccf'],
    black: ['#6d6469', '#514a4f', '#877d82'],
  },
  draw: (pen, [a, b, c]) => ({
    body:
      pen.path('M25 92c0-14 6-24 23-24s23 10 23 24Z', b) +
      pen.stroke(
        'M36 80c7 4 17 4 24 0M34 87c8 4 20 4 28 0',
        a,
        1.8,
        'opacity=".7"',
      ),
    head:
      ears(
        pen.path(
          'M23 48C11 37 5 21 7 9.5c.5-2.6 3.3-3.6 5.5-2.1C24 15 37 23 43 31Z',
          b,
        ) +
          pen.path('M22 39C14.5 31.5 10.5 21.5 11 14 20 20 29.5 26 35 32Z', c),
      ) +
      pen.path(
        'M48 25c15 0 25 8 25 21 0 9-6 13-10 19-3.5 6-8 10-15 10s-11.5-4-15-10c-4-6-10-10-10-19 0-13 10-21 25-21Z',
        a,
      ) +
      pen.stroke(
        'M39 30.5c5-2.5 13-2.5 18 0M38 35.5c6-3 14-3 20 0M42 40c4-2 8-2 12 0',
        b,
        1.7,
        'opacity=".8"',
      ) +
      eyes(pen, 35.5, 48.5, { iris: '#a9cf6e', radius: 5.4, slit: 0.5 }) +
      catMouth(pen, { muzzle: c, nose: '#d98577' }),
  }),
});

export const SphynxIcon = createBreedIcon(sphynx, 'SphynxIcon');
