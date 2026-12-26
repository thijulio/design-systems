import { FLAT } from '../_art/pen';
import { catBody, catMouth, whiskers } from '../_art/cat';
import { ears, mirror } from '../_art/shapes';
import { eyes, spots } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const bengal = defineBreed({
  name: 'bengal',
  species: 'cat',
  backdrop: '#cfe3e0',
  coats: {
    golden: ['#e3a657', '#cf8d3d', '#6b4022', '#fbe6c0'],
    snow: ['#f1e4cf', '#dfcdb0', '#97765a', '#fffaf0'],
    silver: ['#c6cacd', '#a9aeb3', '#3f434a', '#f7f7f4'],
    black: ['#4d494d', '#393639', '#262427', '#7b757a'],
  },
  draw: (pen, [a, b, s, w]) => ({
    body:
      catBody(pen, b, w) +
      mirror(
        spots(pen, s, [
          [24, 82, 3.2, 2.3],
          [31, 88, 3, 2.1],
          [31, 77, 2.2, 1.7],
        ]),
      ),
    head:
      ears(
        pen.path(
          'M21 47C18 37 18 26 20.5 18.5c.8-2.4 3.5-3 5.4-1.4L44 29Z',
          b,
        ) + pen.path('M25 37c-1-5-.8-10 .3-14L36 31Z', '#f2bda0'),
      ) +
      pen.path(
        'M48 25c17 0 28 9.5 28 24 0 9-6 15-11 19-5 5-10 7-17 7s-12-2-17-7c-5-4-11-10-11-19 0-14.5 11-24 28-24Z',
        a,
      ) +
      pen.clip(
        'M48 25c17 0 28 9.5 28 24 0 9-6 15-11 19-5 5-10 7-17 7s-12-2-17-7c-5-4-11-10-11-19 0-14.5 11-24 28-24Z',
        mirror(
          pen.path('M42.5 24l3.5 0 .5 12c0 1.3-1.6 1.5-2 .3Z', s, '', FLAT) +
            pen.path(
              'M34.5 26l3.7-1.5 2 9.5c.2 1.3-1.3 1.7-1.9.6Z',
              s,
              '',
              FLAT,
            ) +
            spots(pen, s, [
              [29.5, 34, 2.7, 2],
              [24.5, 41, 2.5, 1.9],
              [35, 37.5, 1.6, 1.3],
            ]) +
            pen.path(
              'M17 48l11 2.5c1.2.4.9 2.1-.3 2L18 53ZM20 60l8-2.5c1.2-.3 1.7 1.3.6 1.9L22 64Z',
              s,
              '',
              FLAT,
            ),
        ) + pen.ellipse(48, 40, 1.6, 2, s, '', FLAT),
      ) +
      eyes(pen, 34.5, 48.5, {
        iris: '#7fc08a',
        radius: 4.7,
        slit: 0.5,
        ring: w,
      }) +
      catMouth(pen, { muzzle: w, nose: '#c9705a' }) +
      whiskers(pen, '#ffffffdd') +
      mirror(
        spots(pen, s, [
          [38.5, 59, 0.8, 0.8],
          [36, 61.5, 0.8, 0.8],
          [39.5, 62.5, 0.8, 0.8],
        ]),
      ),
  }),
});

export const BengalIcon = createBreedIcon(bengal, 'BengalIcon');
