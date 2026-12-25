export type GlyphVariant = 'line' | 'duotone' | 'solid';

/** One shape of a glyph. Later layers cut out the ones below them. */
export interface GlyphLayer {
  /** Outlines; filled in `solid`. */
  shapes: readonly string[];
  /** Areas tinted in `duotone`. */
  accents?: readonly string[];
  /** Strokes inside the shape; cut out in `solid`. */
  lines?: readonly string[];
  /** Filled marks inside the shape; cut out in `solid`. */
  marks?: readonly string[];
  /** Extra openings, `solid` only. */
  holes?: readonly string[];
  /** Fills `shapes` with the even-odd rule (rings). */
  evenOdd?: boolean;
}

/** One generic glyph on a 24-unit grid. */
export interface GlyphDefinition<Name extends string = string> {
  name: Name;
  layers: readonly GlyphLayer[];
  /** Strokes outside every shape. */
  strokes?: readonly string[];
}

export const defineGlyph = <Name extends string>(
  glyph: GlyphDefinition<Name>,
): GlyphDefinition<Name> => glyph;

// The contract's `--ds-accent-soft` is near white in some brands, so the tint
// is mixed from the accent itself.
const ACCENT =
  'var(--ds-pet-icon-accent, color-mix(in srgb, var(--ds-accent) 50%, transparent))';

const paths = (list: readonly string[] = [], attrs = ''): string =>
  list.map((d) => `<path d="${d}"${attrs && ` ${attrs}`}/>`).join('');

/** The markup inside a glyph's svg. `id` is a document-unique mask prefix. */
export function renderGlyph(
  { layers, strokes }: GlyphDefinition,
  {
    variant,
    strokeWidth,
    id,
  }: { variant: GlyphVariant; strokeWidth: number; id: string },
): string {
  const solid = variant === 'solid';

  const drawn = layers.map((layer, i) => {
    const above = layers.slice(i + 1).flatMap(({ shapes }) => shapes);
    let cutouts = '';
    if (above.length > 0) {
      // Solid layers have no outline, so a gap keeps them apart.
      const gap = solid
        ? `stroke="#000" stroke-width="${strokeWidth + 1.9}"`
        : 'stroke="none"';
      cutouts += `<g fill="#000" ${gap}>${paths(above)}</g>`;
    }
    if (solid) {
      cutouts +=
        `<g stroke="#000" fill="none" stroke-width="${strokeWidth}">${paths(layer.lines)}</g>` +
        `<g fill="#000" stroke="none">${paths(layer.marks)}${paths(layer.holes)}</g>`;
    }

    const accents =
      variant === 'duotone'
        ? `<g fill="${ACCENT}" stroke="none">${paths(layer.accents)}</g>`
        : '';
    const ink = solid
      ? `<g fill="currentColor">${paths(layer.shapes, layer.evenOdd ? 'fill-rule="evenodd"' : '')}</g>`
      : `${paths(layer.shapes)}${paths(layer.lines)}<g fill="currentColor" stroke="none">${paths(layer.marks)}</g>`;

    if (!cutouts) return accents + ink;
    const maskId = `${id}-mask-${i}`;
    return (
      `<mask id="${maskId}" maskUnits="userSpaceOnUse" x="-1" y="-1" width="26" height="26">` +
      `<path d="M-1-1h26v26H-1z" fill="#fff" stroke="none"/>${cutouts}</mask>` +
      `<g mask="url(#${maskId})">${accents}${ink}</g>`
    );
  });

  return drawn.join('') + paths(strokes);
}
