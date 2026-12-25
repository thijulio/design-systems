import { lineMask, luminance, toneMask } from './color';

export type BreedVariant = 'color' | 'tone' | 'line';

/** How a filled shape behaves in the one-colour variants. */
export interface ShapeOptions {
  /** `line`: a tint with no outline. */
  noOutline?: boolean;
  /** `line`: solid when dark, cut out when light (stripes, spots). */
  flat?: boolean;
  /** Always solid ink (pupils, nose). */
  ink?: boolean;
  /** Always cut out (highlights). */
  hole?: boolean;
  /** `line`: outline width multiplier. */
  outline?: number;
}

export const NO_OUTLINE: ShapeOptions = { noOutline: true };
export const FLAT: ShapeOptions = { flat: true };
export const KEEP_INK: ShapeOptions = { ink: true };

/** Draws one breed in one variant. Every method returns svg markup. */
export interface Pen {
  readonly variant: BreedVariant;
  path(d: string, fill: string, attrs?: string, options?: ShapeOptions): string;
  ellipse(
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    fill: string,
    attrs?: string,
    options?: ShapeOptions,
  ): string;
  stroke(d: string, color: string, width?: number, attrs?: string): string;
  /** Markup clipped to the path `d`. */
  clip(d: string, markup: string): string;
  /** A detail too fine for the `line` variant, which drops it. */
  detail(markup: string): string;
  /** `line`: redraws an outline over the markings that covered it. */
  rim(d: string): string;
  /** `line`: swaps fur too light to register for a gray that does. */
  visible(fill: string): string;
}

export function createPen(
  variant: BreedVariant,
  strokeWidth: number,
  id: string,
): Pen {
  let clips = 0;

  const paint = (fill: string, options: ShapeOptions = {}): string => {
    if (variant === 'color') return `fill="${fill}"`;
    if (options.hole) return 'fill="#000"';
    if (variant === 'tone') {
      return `fill="${options.ink ? '#fff' : toneMask(fill)}"`;
    }
    if (options.ink) return 'fill="#fff"';
    if (options.noOutline) return `fill="${lineMask(fill)}"`;
    if (options.flat) {
      return `fill="${luminance(fill) < 0.62 ? '#fff' : '#000'}"`;
    }
    return `fill="${lineMask(fill)}" stroke="#fff" stroke-width="${strokeWidth * (options.outline ?? 1)}" stroke-linejoin="round"`;
  };

  const strokeColor = (color: string): string => {
    if (variant === 'color') return color;
    return variant === 'tone' ? toneMask(color) : '#fff';
  };

  return {
    variant,
    path: (d, fill, attrs = '', options) =>
      `<path d="${d}" ${paint(fill, options)} ${attrs}/>`,
    ellipse: (cx, cy, rx, ry, fill, attrs = '', options) =>
      `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" ${paint(fill, options)} ${attrs}/>`,
    stroke: (d, color, width = 2, attrs = '') =>
      `<path d="${d}" fill="none" stroke="${strokeColor(color)}" stroke-width="${
        variant === 'line' ? Math.max(width * 0.85, strokeWidth * 0.8) : width
      }" stroke-linecap="round" stroke-linejoin="round" ${attrs}/>`,
    clip: (d, markup) => {
      const clipId = `${id}-clip-${clips++}`;
      return `<clipPath id="${clipId}"><path d="${d}"/></clipPath><g clip-path="url(#${clipId})">${markup}</g>`;
    },
    detail: (markup) => (variant === 'line' ? '' : markup),
    rim: (d) =>
      variant === 'line'
        ? `<path d="${d}" fill="none" stroke="#fff" stroke-width="${strokeWidth}" stroke-linejoin="round"/>`
        : '',
    visible: (fill) =>
      variant === 'line' && luminance(fill) >= 0.6 ? '#909090' : fill,
  };
}
