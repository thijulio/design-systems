import { catMouth, whiskers } from '../_art/cat';
import { eyes } from '../_art/features';
import { shiftY, mirror, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 25c14 0 22 8 22 21 0 9-4 15-8 21-3 7-7 11-14 11s-11-4-14-11c-4-6-8-12-8-21 0-13 8-21 22-21Z';

export const cornishRex = defineBreed({
  name: 'cornish-rex',
  species: 'cat',
  backdrop: '#f4c9bd',
  coats: {
    gray: ['#a3a9b1', '#868d96', '#c3c8ce'],
    black: ['#49464d', '#353339', '#66636b'],
    white: ['#fffcf5', '#e6dccd', '#ffffff'],
    red: ['#e39b61', '#c67d42', '#f6cfa6'],
    cream: ['#f3dcb7', '#dcbd8c', '#fdefd8'],
    chocolate: ['#84604c', '#644636', '#a3806c'],
  },
  draw: (pen, [a, b, m]) => ({
    body:
      pen.path('M26 92c0-14 8-24 22-24s22 10 22 24Z', b) +
      mirror(
        pen.stroke(
          'M34 80c3-2 5 2 8 0s4-2 6 0M34 87c3-2 5 2 8 0s4-2 6 0',
          a,
          1.8,
        ),
      ),
    head:
      ears(
        pen.path(
          'M28 42C21 30 18 17 20 5c.4-2.5 3-3.2 4.8-1.5C32 11 39 19 43 29Z',
          b,
        ) +
          pen.path('M29 34c-4-8-6-16-5.5-23.5C29 16 34 22 37.5 29Z', '#efb3a4'),
      ) +
      pen.path(HEAD, a) +
      mirror(
        pen.stroke(
          'M37 31c2-2 4 1 6-1s3-1 5 0M33 37c2-2 4 1 6-1s5-1 9 0M28 56c2-1 3 1 5 0',
          b,
          1.8,
        ),
      ) +
      eyes(pen, 36, 47, { iris: '#d9a94e', radius: 4.8, slit: 0.5 }) +
      shiftY(3, catMouth(pen, { muzzle: m })) +
      pen.detail(whiskers(pen, '#fffaf1cc')),
  }),
});

export const CornishRexIcon = createBreedIcon(cornishRex, 'CornishRexIcon');
