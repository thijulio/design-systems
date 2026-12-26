import { WHITE } from '../_art/color';
import { DOG_HEAD_SOFT, dogBody, dogMouth } from '../_art/dog';
import { eyes } from '../_art/features';
import { NO_OUTLINE } from '../_art/pen';
import { ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

export const jackRussell = defineBreed({
  name: 'jack-russell',
  species: 'dog',
  backdrop: '#d8e4cf',
  coats: {
    'tan-and-white': ['#d08a4c', '#b06a30', '#d08a4c'],
    'black-and-white': ['#44424a', '#323038', '#44424a'],
    tricolor: ['#44424a', '#323038', '#cf8a4c'],
  },
  draw: (pen, [a, b, t]) => ({
    body: dogBody(pen, '#efe6d6'),
    head:
      pen.path(DOG_HEAD_SOFT, WHITE) +
      pen.clip(
        DOG_HEAD_SOFT,
        pen.path(
          'M20 14h25c1 9-1 17-4 24-2 7-4 12-9 15-5 1.5-9 0-13-3Z',
          a,
          '',
          NO_OUTLINE,
        ) +
          pen.path(
            'M76 14H53c-1 8 .5 14 3 20 2 7 5 13 9 15.5 4 1.5 9 .5 13-2.5Z',
            a,
            '',
            NO_OUTLINE,
          ) +
          pen.path(
            'M22 49c5 5 11 3 14-3 2 6-1 12-6 14-4-2-7-6-8-11ZM75 45c-5 5-11 4-14-1-1 6 1 12 6 14 5-2 8-6 8-13Z',
            t,
            '',
            NO_OUTLINE,
          ),
      ) +
      pen.rim(DOG_HEAD_SOFT) +
      ears(
        pen.path(
          'M38 23C31 15.5 20 14 13.5 19 10 22 10.5 30 14 38.5c.8 1.9 2.7 2 3.9.4C22 33 28 30.5 34 29c3-1 6-3.5 4-6Z',
          b,
        ),
      ) +
      eyes(pen, 36.5, 44) +
      dogMouth(pen, false),
  }),
});

export const JackRussellIcon = createBreedIcon(jackRussell, 'JackRussellIcon');
