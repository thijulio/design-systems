import { dogMouth } from '../_art/dog';
import { bib, eyes, irisOn } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const cockerSpaniel = defineBreed({
  name: 'cocker-spaniel',
  species: 'dog',
  backdrop: '#f7d3c4',
  coats: {
    golden: ['#e3b06a', '#c98a42', '#f2d09a'],
    red: ['#bd6f3d', '#96512a', '#d79663'],
    black: ['#43424a', '#302f36', '#5b5962'],
    chocolate: ['#7d5238', '#5d3a27', '#98694c'],
    cream: ['#f3deb8', '#dcbd8b', '#fdf0d6'],
  },
  draw: (pen, [a, b, c]) => ({
    body:
      pen.path('M15 92c0-15 13-24 33-24s33 9 33 24Z', b) +
      bib(
        pen,
        'M29 75l5 5 4-3 4 6 6-3 6 3 4-6 4 3 5-5',
        'c2 6 2 11 2 17H27c0-6 0-11 2-17Z',
        c,
      ),
    head:
      pen.path(
        'M48 15c14 0 23 10 24 25 .6 9-3 15-6.5 21C61 72 56 77 48 77s-13-5-17.5-16C27 55 23.4 49 24 40c1-15 10-25 24-25Z',
        a,
      ) +
      pen.path(
        'M48 44c8 0 13 6 14 14 .8 10-5 19-14 19s-14.8-9-14-19c1-8 6-14 14-14Z',
        c,
        '',
        NO_OUTLINE,
      ) +
      pen.rim(
        'M48 15c14 0 23 10 24 25 .6 9-3 15-6.5 21C61 72 56 77 48 77s-13-5-17.5-16C27 55 23.4 49 24 40c1-15 10-25 24-25Z',
      ) +
      pen.path(
        'M48 12.5c4 0 7 2 9.5 5.5-2 .2-3.5.8-4.5 2-1.5-1-3.2-1.3-5-1-1.8-.3-3.5 0-5 1-1-1.2-2.5-1.8-4.5-2 2.5-3.5 5.5-5.5 9.5-5.5Z',
        a,
      ) +
      ears(
        pen.path(
          'M27 33C17 34 9.5 45 8.5 58c-.8 9 .5 16 3.5 21 2.5-.4 4-1.5 5.2-3.3 1 2.4 2.6 3.9 5 4.6 1.3-1.3 2-2.8 2.3-4.6 1.7.9 3.3 1 5 .4C33 67 34 57 33 48c-.7-7-1.5-15-6-15Z',
          b,
        ) +
          pen.detail(
            pen.stroke('M16 55c-1 5-1 9 0 13M24 56c.8 4 .8 8 0 12', a, 1.7),
          ),
      ) +
      eyes(pen, 37.5, 42, { radius: 4.5, ...irisOn(a) }) +
      dogMouth(pen, false),
  }),
});

export const CockerSpanielIcon = createBreedIcon(
  cockerSpaniel,
  'CockerSpanielIcon',
);
