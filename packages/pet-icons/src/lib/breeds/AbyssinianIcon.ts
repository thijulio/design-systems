import { FLAT, NO_OUTLINE } from '../_art/pen';
import { catMouth, whiskers } from '../_art/cat';
import { ears, mirror } from '../_art/shapes';
import { eyes } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const abyssinian = defineBreed({
  name: 'abyssinian',
  species: 'cat',
  backdrop: '#cfe3e0',
  coats: {
    ruddy: ['#cf8a54', '#ab663a', '#5b3320', '#f4d3ab'],
    blue: ['#a9b0bb', '#858e9c', '#4e5767', '#e9dfd6'],
    cinnamon: ['#c9713f', '#a85629', '#6d3216', '#f8d3ac'],
    fawn: ['#e6c19c', '#cba077', '#8c6243', '#fbeedd'],
  },
  draw: (pen, [a, b, s, w]) => ({
    body:
      pen.path('M22 92c0-15 10-24 26-24s26 9 26 24Z', b) +
      pen.path('M37 92c0-12 3-20 11-20s11 8 11 20Z', w, '', NO_OUTLINE),
    head:
      ears(
        pen.path(
          'M22 47C14 35 11.5 19.5 13.5 9c.5-2.6 3.3-3.4 5.3-1.7C28.5 14.5 38.5 23 44 31Z',
          b,
        ) +
          pen.path(
            'M22.5 36c-3.5-7-4.5-14.5-4-20.5C25.5 21 32 26.5 36 32Z',
            '#f0c3a2',
          ),
      ) +
      pen.path(
        'M48 25c16 0 26 9 26 22 0 9-5.5 14-10.5 19-4.5 5-9 9-15.5 9s-11-4-15.5-9C27.5 61 22 56 22 47c0-13 10-22 26-22Z',
        a,
      ) +
      pen.path('M46.5 26h3l-.6 9.5c-.1 1.2-1.7 1.2-1.8 0Z', s, '', FLAT) +
      mirror(
        pen.path('M38.5 28l3-1 .8 8c.1 1.2-1.4 1.5-1.8.4Z', s, '', FLAT) +
          pen.detail(
            pen.path(
              'M26 43.5c3.5-4.5 10-5 15 1.5l1.5 5.5C38 43.5 31 42 26 43.5Z',
              s,
            ),
          ),
      ) +
      eyes(pen, 34.5, 48, {
        iris: '#a8c94f',
        radius: 4.7,
        slit: 0.5,
        ring: w,
      }) +
      catMouth(pen, { muzzle: w, nose: '#c0664e' }) +
      whiskers(pen, '#ffffffcc'),
  }),
});

export const AbyssinianIcon = createBreedIcon(abyssinian, 'AbyssinianIcon');
