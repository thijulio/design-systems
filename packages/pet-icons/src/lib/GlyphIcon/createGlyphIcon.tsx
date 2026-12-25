import { forwardRef, useMemo } from 'react';
import { SvgIcon, type SvgIconProps } from '../_util/SvgIcon';
import { useSvgId } from '../_util/useSvgId';
import {
  renderGlyph,
  type GlyphDefinition,
  type GlyphVariant,
} from './renderGlyph';

export interface GlyphArtProps extends SvgIconProps {
  /**
   * `line` is an outline, `duotone` adds an accent tint
   * (`--ds-pet-icon-accent`), `solid` is filled. All inherit currentColor.
   */
  variant?: GlyphVariant;
  /**
   * Stroke width in viewBox units (0–24). Defaults to one that reads at
   * `size`.
   */
  strokeWidth?: number;
}

/** Renders any glyph definition. Internal: consumers use the named icons. */
export const GlyphArt = forwardRef<
  SVGSVGElement,
  GlyphArtProps & { definition: GlyphDefinition }
>(function GlyphArt(
  {
    definition,
    variant = 'line',
    size = 20,
    strokeWidth = size <= 24 ? 1.75 : 1.6,
    ...props
  },
  ref,
) {
  const id = useSvgId();
  const markup = useMemo(
    () => renderGlyph(definition, { variant, strokeWidth, id }),
    [definition, variant, strokeWidth, id],
  );
  return (
    <SvgIcon
      ref={ref}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
      icon={definition.name}
      size={size}
      strokeWidth={strokeWidth}
      markup={markup}
    />
  );
});
GlyphArt.displayName = 'GlyphArt';

/** Turns a glyph definition into its icon component. */
export function createGlyphIcon(
  definition: GlyphDefinition,
  displayName: string,
) {
  const Icon = forwardRef<SVGSVGElement, GlyphArtProps>(
    function Icon(props, ref) {
      return <GlyphArt ref={ref} {...props} definition={definition} />;
    },
  );
  Icon.displayName = displayName;
  return Icon;
}
