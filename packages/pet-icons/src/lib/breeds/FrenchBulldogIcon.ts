import { INK, WHITE, dimWhite } from '../_art/color';
import { NO_OUTLINE } from '../_art/pen';
import { dogNose } from '../_art/dog';
import { ears, mirror, shiftY } from '../_art/shapes';
import { eyes, irisOn } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const frenchBulldog = defineBreed({
  name: 'french-bulldog',
  species: 'dog',
  backdrop: '#f7d3c4',
  coats: {
    blue: ['#8a96a5', '#717d8d'],
    fawn: ['#e2b884', '#c99a62'],
    brindle: ['#4c4340', '#38312f'],
    black: ['#4b484c', '#353236'],
    chocolate: ['#8a5e46', '#6a4431'],
    cream: ['#f4dfba', '#dfc08e'],
    white: ['#fffaf1', '#e4d9c8'],
  },
  draw: (pen, [a, b]) => ({
    body:
      pen.path('M12 92c0-14 14-22 36-22s36 8 36 22Z', b) +
      pen.path(
        'M31 92c1-11 7-17 17-17s16 6 17 17Z',
        dimWhite(WHITE),
        '',
        NO_OUTLINE,
      ),
    head:
      ears(
        pen.path(
          'M21 46C14 34 12.5 18 17 9.5c2.7-5 8.5-5 11.8-.7C34 16 37 24 38 32Z',
          b,
        ) +
          pen.path(
            'M22.5 36c-3-8-3.5-17-1.5-22 1.2-2.5 3.7-2.5 5.2-.2C29.5 19 31.5 26 32 31Z',
            '#f1bcae',
          ),
      ) +
      pen.path(
        'M48 25c20 0 31 8 31 24 0 18-13 28-31 28S17 67 17 49c0-16 11-24 31-24Z',
        pen.visible(a),
      ) +
      pen.path(
        'M48 25c2.5 0 3 4 3.2 9 .3 6 1.8 10 1.8 15H43c0-5 1.5-9 1.8-15 .2-5 .7-9 3.2-9Z',
        WHITE,
        '',
        NO_OUTLINE,
      ) +
      mirror(
        pen.path(
          'M48 50c-10-1-20 4-20 13.5 0 7 6 10.5 12 10.5 5 0 8-3 8-8Z',
          WHITE,
          '',
          NO_OUTLINE,
        ),
      ) +
      pen.path('M41 61h14v7c0 5-3 8-7 8s-7-3-7-8Z', WHITE, '', NO_OUTLINE) +
      pen.rim(
        'M48 25c20 0 31 8 31 24 0 18-13 28-31 28S17 67 17 49c0-16 11-24 31-24Z',
      ) +
      eyes(pen, 31, 47, { radius: 4.6, ...irisOn(a) }) +
      mirror(pen.stroke('M48 60v3c0 4.5-6.5 7-12.5 4.5', INK, 1.9)) +
      shiftY(-1.5, dogNose(pen)),
  }),
});

export const FrenchBulldogIcon = createBreedIcon(
  frenchBulldog,
  'FrenchBulldogIcon',
);
