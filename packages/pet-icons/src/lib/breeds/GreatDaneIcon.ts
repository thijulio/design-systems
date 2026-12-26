import { INK } from '../_art/color';
import { dogBody, dogNose } from '../_art/dog';
import { eyes, spots } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { shiftY, mirror, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 16c14 0 23 9 23 23 0 9-3 14-5 21-3 11-8 18-18 18s-15-7-18-18c-2-7-5-12-5-21 0-14 9-23 23-23Z';

export const greatDane = defineBreed({
  name: 'great-dane',
  species: 'dog',
  backdrop: '#f4c9bd',
  coats: {
    fawn: ['#ddb077', '#bd8d52', '#3b3230'],
    black: ['#434148', '#2f2d33', '#55535b'],
    blue: ['#8791a0', '#69737f', '#6f7986'],
    brindle: ['#8a6746', '#674a31', '#302725'],
    harlequin: ['#f8f2e6', '#dfd5c4', '#ffffff'],
  },
  draw: (pen, [a, b, m]) => ({
    body: dogBody(pen, b, a),
    head:
      pen.path(HEAD, a) +
      (m === '#ffffff'
        ? pen.clip(
            HEAD,
            spots(pen, '#3a383e', [
              [33, 27, 7, 5],
              [62, 34, 6, 7.5],
              [57, 21, 4, 3],
              [30, 60, 4, 5],
              [67, 58, 4, 5],
            ]),
          )
        : '') +
      pen.path(
        'M48 47c8 0 12 2 14 6 3 7 0 24-14 24S31 60 34 53c2-4 6-6 14-6Z',
        m,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(HEAD) +
      ears(
        pen.path(
          'M35 20C25 14 14 19 12 31c-1.5 10 0 20 4 27 1.2 2 3.5 1.7 4.2-.5C22 50 25 40 32 31c3-4 6.5-8.5 3-11Z',
          m === '#ffffff' ? '#3a383e' : b,
        ),
      ) +
      eyes(pen, 36, 42.5, { iris: '#b98650', radius: 3.9 }) +
      mirror(
        pen.stroke(
          'M48 61v5c0 4.5-7 6-11 3',
          m === '#ffffff' ? INK : '#1b1718',
          1.9,
        ),
      ) +
      shiftY(1, dogNose(pen, '#171314')),
  }),
});

export const GreatDaneIcon = createBreedIcon(greatDane, 'GreatDaneIcon');
