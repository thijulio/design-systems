import { NO_OUTLINE } from '../_art/pen';
import { dimWhite } from '../_art/color';
import { dogMouth } from '../_art/dog';
import { ears, mirror, shiftY } from '../_art/shapes';
import { eyes, irisOn } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const shibaInu = defineBreed({
  name: 'shiba-inu',
  species: 'dog',
  backdrop: '#d8e4cf',
  coats: {
    red: ['#e08c48', '#c97334', '#fff4e2'],
    'black-and-tan': ['#46403e', '#322d2c', '#f3dcc0'],
    cream: ['#f1ddb9', '#dcc08f', '#fffaf0'],
  },
  draw: (pen, [a, b, w]) => ({
    body:
      pen.path('M17 92c0-14 12-23 31-23s31 9 31 23Z', b) +
      pen.path(
        'M29 92c1-12 8-19 19-19s18 7 19 19Z',
        dimWhite(w),
        '',
        NO_OUTLINE,
      ),
    head:
      ears(
        pen.path(
          'M20 44C16.5 33 17 21 20 13.5c.9-2.3 3.6-2.8 5.4-1C33 18 39.5 24.5 43 31Z',
          b,
        ) +
          pen.path(
            'M24.5 34c-1.3-5.5-1-11 0-15C29.5 22.5 33.5 27 36 31Z',
            '#f6d3b8',
          ),
      ) +
      pen.path(
        'M48 23c18 0 31 10 31 25 0 8-5 13.5-11 18-5.5 5-12 11-20 11s-14.5-6-20-11c-6-4.5-11-10-11-18 0-15 13-25 31-25Z',
        pen.visible(a),
      ) +
      pen.path(
        'M48 46.5c5 0 7.5 2.5 10.5 4.5 6 3 13 2.5 19 .5-1.3 6-5.3 10.5-9.5 14.5-5.5 5-12 11-20 11s-14.5-6-20-11c-4.2-4-8.2-8.5-9.5-14.5 6 2 13 2.5 19-.5 3-2 5.5-4.5 10.5-4.5Z',
        w,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(
        'M48 23c18 0 31 10 31 25 0 8-5 13.5-11 18-5.5 5-12 11-20 11s-14.5-6-20-11c-6-4.5-11-10-11-18 0-15 13-25 31-25Z',
      ) +
      mirror(pen.ellipse(36, 35.5, 3, 2, w, '', NO_OUTLINE)) +
      eyes(pen, 34.5, 45, { radius: 4, ...irisOn(a) }) +
      shiftY(-1, dogMouth(pen, false)),
  }),
});

export const ShibaInuIcon = createBreedIcon(shibaInu, 'ShibaInuIcon');
