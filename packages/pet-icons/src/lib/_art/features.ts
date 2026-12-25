import { INK, luminance } from './color';
import { FLAT, KEEP_INK, NO_OUTLINE, type Pen } from './pen';

export interface EyeOptions {
  /** Pupil radius. */
  radius?: number;
  iris?: string;
  /** Pupil width as a share of its radius: narrow for cats. */
  slit?: number;
  /** Fur ring around the eye. */
  ring?: string;
  /** Pupil colour when there is no iris. */
  ink?: string;
}

/** One eye. */
export const eye = (
  pen: Pen,
  x: number,
  y: number,
  { radius: r = 4.3, iris, slit = 0.62, ring, ink = INK }: EyeOptions = {},
): string => {
  const line = pen.variant === 'line';
  const ringMarkup = ring
    ? pen.detail(pen.ellipse(x, y, r + 1.7, r + 1.9, ring))
    : '';

  let irisMarkup = '';
  if (iris && line) {
    irisMarkup = pen.ellipse(x, y, r + 0.3, r + 0.5, '#ffffff', '', {
      outline: 0.7,
    });
  } else if (iris && pen.variant === 'tone') {
    irisMarkup = `<ellipse cx="${x}" cy="${y}" rx="${r + 0.7}" ry="${r + 0.9}" fill="#262626"/>`;
  } else if (iris) {
    irisMarkup = pen.ellipse(x, y, r + 0.7, r + 0.9, iris);
  }

  const pupil = iris
    ? pen.ellipse(
        x,
        y,
        r * slit * (line ? 0.92 : 1),
        r * (line ? 0.8 : 0.92),
        INK,
        '',
        KEEP_INK,
      )
    : pen.ellipse(x, y, r * 0.88, r, ink, '', KEEP_INK);
  const highlight = pen.ellipse(
    x + r * 0.3,
    y - r * 0.38,
    r * 0.3,
    r * 0.32,
    '#fff',
    '',
    { hole: true },
  );
  const glint =
    pen.variant === 'color'
      ? pen.ellipse(
          x - r * 0.28,
          y + r * 0.42,
          r * 0.14,
          r * 0.15,
          '#fff',
          'opacity=".7"',
        )
      : '';

  return `<g data-part="eye">${ringMarkup}${irisMarkup}<g data-part="pupil">${pupil}${highlight}${glint}</g></g>`;
};

/** Both eyes, given the left one. `right` overrides options for an odd pair. */
export const eyes = (
  pen: Pen,
  x: number,
  y: number,
  { right, ...options }: EyeOptions & { right?: EyeOptions } = {},
): string =>
  eye(pen, x, y, options) + eye(pen, 96 - x, y, { ...options, ...right });

/** Dark coats need a lighter iris for the eyes to read. */
export const irisOn = (fur: string): EyeOptions =>
  luminance(fur) < 0.32 ? { iris: '#a8744a', slit: 0.74 } : {};

export const spots = (
  pen: Pen,
  color: string,
  positions: ReadonlyArray<readonly [number, number, number, number]>,
): string =>
  positions
    .map(([x, y, rx, ry]) => pen.ellipse(x, y, rx, ry, color, '', FLAT))
    .join('');

/** Fringed chest: `zigzag` is the fringe, `rest` closes the shape. */
export const bib = (
  pen: Pen,
  zigzag: string,
  rest: string,
  color: string,
): string =>
  pen.path(zigzag + rest, color, '', NO_OUTLINE) +
  (pen.variant === 'line' ? pen.stroke(zigzag, INK, 2.2) : '');

export interface MouthOptions {
  nose?: string;
  line?: string;
}
