import {
  CAT_EAR_INNER,
  CAT_EAR,
  catBody,
  catMouth,
  whiskers,
  tabbyStripes,
} from '../_art/cat';
import { eyes } from '../_art/features';
import { FLAT } from '../_art/pen';
import { mirror, ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

const HEAD =
  'M48 25c18 0 30 10 30 25 0 6-1 9-2 12-3 9-14 14-28 14s-25-5-28-14c-1-3-2-6-2-12 0-15 12-25 30-25Z';

export const americanShorthair = defineBreed({
  name: 'american-shorthair',
  species: 'cat',
  backdrop: '#cfe3e0',
  coats: {
    silver: ['#ccd1d5', '#a6adb4', '#4a4f57', '#fbfaf6'],
    brown: ['#ac8560', '#876444', '#46332a', '#f3e1c6'],
    red: ['#e8a062', '#cd8040', '#a95a29', '#fdebd1'],
    black: ['#46444c', '#323138', '#323138', '#63616a'],
    blue: ['#99a3af', '#7c8793', '#5c6773', '#d5dade'],
    white: ['#fffdf8', '#e8dfd1', '#eee6da', '#ffffff'],
  },
  draw: (pen, [a, b, s, m]) => ({
    body:
      catBody(pen, b, a) +
      mirror(pen.path('M20 84c5-2 10-2 14 1-4 0-8 1-11 3l-4 1Z', s, '', FLAT)),
    head:
      ears(pen.path(CAT_EAR, b) + pen.path(CAT_EAR_INNER, '#f0b3a4')) +
      pen.path(HEAD, a) +
      pen.clip(
        HEAD,
        tabbyStripes(pen, s) +
          mirror(pen.path('M20 64c6-4 10-4 14-1-5 0-8 2-11 6Z', s, '', FLAT)),
      ) +
      pen.rim(HEAD) +
      eyes(pen, 34, 49, { iris: '#b9c65a', radius: 5, slit: 0.52 }) +
      catMouth(pen, { muzzle: m }) +
      whiskers(pen, '#fffaf1cc'),
  }),
});

export const AmericanShorthairIcon = createBreedIcon(
  americanShorthair,
  'AmericanShorthairIcon',
);
