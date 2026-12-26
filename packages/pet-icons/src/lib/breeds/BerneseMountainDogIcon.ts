import { WHITE, dimWhite } from '../_art/color';
import { dogMouth } from '../_art/dog';
import { bib, eyes, irisOn } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { ears, mirror } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const berneseMountainDog = defineBreed({
  name: 'bernese-mountain-dog',
  species: 'dog',
  backdrop: '#cfe3e0',
  coats: {
    tricolor: ['#393740', '#28262d', '#b8652f'],
  },
  draw: (pen, [a, b, t]) => ({
    body:
      pen.path('M13 92c0-15 14-25 35-25s35 10 35 25Z', b) +
      bib(
        pen,
        'M27 74l6 5 4-3 4 6 7-3 7 3 4-6 4 3 6-5',
        'c2 6 2 12 2 18H25c0-6 0-12 2-18Z',
        dimWhite(WHITE),
      ),
    head:
      pen.path(
        'M48 16c18 0 29 11 29 28 0 9-4.5 15-8.5 20.5C63 73 57 78 48 78s-15-5-20.5-13.5C23.5 59 19 53 19 44c0-17 11-28 29-28Z',
        a,
      ) +
      pen.clip(
        'M48 16c18 0 29 11 29 28 0 9-4.5 15-8.5 20.5C63 73 57 78 48 78s-15-5-20.5-13.5C23.5 59 19 53 19 44c0-17 11-28 29-28Z',
        mirror(
          pen.path('M18 54c6-4 14-3 17 3 2 6 1 13 0 21H18Z', t, '', NO_OUTLINE),
        ),
      ) +
      pen.path(
        'M48 16c2.5 0 3.2 5 3.5 11 .4 8 2.5 14 7.5 20 7 9.5 0 31-11 31S30 56.5 37 47c5-6 7.1-12 7.5-20 .3-6 1-11 3.5-11Z',
        WHITE,
      ) +
      pen.rim(
        'M48 16c18 0 29 11 29 28 0 9-4.5 15-8.5 20.5C63 73 57 78 48 78s-15-5-20.5-13.5C23.5 59 19 53 19 44c0-17 11-28 29-28Z',
      ) +
      mirror(pen.ellipse(35.5, 34.5, 3.3, 2.1, t, '', NO_OUTLINE)) +
      ears(
        pen.path(
          'M31 19C19 15 10.5 25 9.5 41c-.5 9 1 16 4.5 20 4.5 1 7.5-2 9.5-8.5 2-7 4.5-13 9.5-18.5 3.5-4 4-13.5-2-15Z',
          b,
        ),
      ) +
      eyes(pen, 34.5, 44, irisOn(a)) +
      dogMouth(pen, true),
  }),
});

export const BerneseMountainDogIcon = createBreedIcon(
  berneseMountainDog,
  'BerneseMountainDogIcon',
);
