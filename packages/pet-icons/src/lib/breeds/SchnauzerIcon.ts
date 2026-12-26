import { dogBody, dogMouth } from '../_art/dog';
import { ears, mirror } from '../_art/shapes';
import { eyes, irisOn } from '../_art/features';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const schnauzer = defineBreed({
  name: 'schnauzer',
  species: 'dog',
  backdrop: '#f4c9bd',
  coats: {
    'salt-and-pepper': ['#8d949c', '#666d76', '#f1f1ec'],
    black: ['#48494f', '#313238', '#77797f'],
    white: ['#f7f1e6', '#ddd3c2', '#ffffff'],
  },
  draw: (pen, [a, b, w]) => ({
    body: dogBody(pen, b, a),
    head:
      pen.path(
        'M48 20c17 0 26 8 26 22 0 9-3 15-7 21-4 8-10 13-19 13s-15-5-19-13c-4-6-7-12-7-21 0-14 9-22 26-22Z',
        a,
      ) +
      ears(
        pen.path(
          'M21 20c6-4.5 15-3 21 1.5C38 31 32 37 23 41 17.5 36 16 26 21 20Z',
          b,
        ),
      ) +
      eyes(pen, 36, 44.5, irisOn(a)) +
      mirror(
        pen.path(
          'M44 40.5C41.5 34 35 31.5 28.5 33c-2.7.6-4.7 2.7-5.5 6C30 37.5 37.5 38 44 40.5Z',
          w,
        ),
      ) +
      pen.path(
        'M48 48c9 0 16 3 19 9 3 9 1 18-3 27-2.5-1-4-2.5-5-4.5-1 3-3 5.5-5 6.5-1.5-1-4-3-6-5-2 2-4.5 4-6 5-2-1-4-3.5-5-6.5-1 2-2.5 3.5-5 4.5-4-9-6-18-3-27 3-6 10-9 19-9Z',
        w,
      ) +
      mirror(
        pen.stroke(
          'M39 70c-.5 3-.5 5 .3 8M33 65c-1.2 3-1.5 6-1 9',
          a,
          1.6,
          'opacity=".45"',
        ),
      ) +
      dogMouth(pen, false),
  }),
});

export const SchnauzerIcon = createBreedIcon(schnauzer, 'SchnauzerIcon');
