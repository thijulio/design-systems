import { WHITE } from '../_art/color';
import { DOG_HEAD_SOFT, dogBody, dogMouth } from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { mirror, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const cavalier = defineBreed({
  name: 'cavalier',
  species: 'dog',
  backdrop: '#cfe0ea',
  coats: {
    blenheim: ['#c2703c', '#a2562a', '#fffaf1', '#c2703c'],
    tricolor: ['#3a373c', '#2a272c', '#fffaf1', '#c2703c'],
    'black-and-tan': ['#3f3b41', '#2c292e', '#3f3b41', '#c07a3f'],
    ruby: ['#b4622f', '#934c22', '#c2723c', '#b4622f'],
  },
  draw: (pen, [a, b, w, t]) => ({
    body: dogBody(pen, w === WHITE ? '#eee2d0' : b, w === a ? t : w),
    head:
      pen.path(DOG_HEAD_SOFT, a) +
      (w === WHITE
        ? pen.path(
            'M48 18c4 0 4.5 6 5 13 .6 8 3 12 8 17 6 6 4 28-13 28S29 54 35 48c5-5 7.4-9 8-17 .5-7 1-13 5-13Z',
            w,
            '',
            NO_OUTLINE,
          )
        : pen.path(
            'M48 50c7 0 12 3 12.5 9 .5 8-5 17-12.5 17s-13-9-12.5-17c.5-6 5.5-9 12.5-9Z',
            t,
            '',
            NO_OUTLINE,
          )) +
      mirror(pen.ellipse(35.5, 36, 2.8, 1.8, t, '', NO_OUTLINE)) +
      pen.rim(DOG_HEAD_SOFT) +
      ears(
        pen.path(
          'M31 22C19 20 9 33 7 51c-1 11 0 21 4 27 2-1 3-2 4-4 1.5 2 3 3 5 3 1-2 1.5-3 2-5 1.5 1 3 1.5 4.5 1.2C24 60 27 47 33 36c3-6 3-13-2-14Z',
          b,
        ),
      ) +
      eyes(pen, 35, 45.5, { radius: 5.2, iris: '#7b5133', slit: 0.78 }) +
      dogMouth(pen, false),
  }),
});

export const CavalierIcon = createBreedIcon(cavalier, 'CavalierIcon');
