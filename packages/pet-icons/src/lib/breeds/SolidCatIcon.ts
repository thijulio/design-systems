import {
  CAT_EAR,
  CAT_EAR_INNER,
  CAT_HEAD,
  catBody,
  catMouth,
  whiskers,
} from '../_art/cat';
import { eyes } from '../_art/features';
import { ears } from '../_art/shapes';
import { createBreedIcon } from '../BreedIcon/createBreedIcon';
import { defineBreed } from '../BreedIcon/defineBreed';

/** The cat of no breed in one colour. Striped, it is `tabby`; with white, `tuxedo` or `patched-cat`. */
export const solidCat = defineBreed({
  name: 'solid-cat',
  species: 'cat',
  backdrop: '#f4c9bd',
  coats: {
    black: ['#42414a', '#2f2e36', '#5a5963'],
    white: ['#fffdf8', '#e9dfd0', '#ffffff'],
    gray: ['#9aa3ad', '#7d8791', '#b6bdc5'],
    orange: ['#eb9f61', '#d5803f', '#f8cfa4'],
    cream: ['#f4dfbb', '#dfc08f', '#fff2dc'],
    brown: ['#8d6650', '#6f4d3b', '#ad8871'],
  },
  draw: (pen, [a, b, m]) => ({
    body: catBody(pen, b, a),
    head:
      ears(pen.path(CAT_EAR, b) + pen.path(CAT_EAR_INNER, '#f0b3a4')) +
      pen.path(CAT_HEAD, a) +
      eyes(pen, 34, 49, { iris: '#c5cc55', radius: 4.7, slit: 0.52 }) +
      catMouth(pen, { muzzle: m }) +
      whiskers(pen, '#fffaf1cc'),
  }),
});

export const SolidCatIcon = createBreedIcon(solidCat, 'SolidCatIcon');
