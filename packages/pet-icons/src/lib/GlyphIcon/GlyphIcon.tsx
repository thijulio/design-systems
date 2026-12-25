import { forwardRef } from 'react';
import { GlyphArt, type GlyphArtProps } from './createGlyphIcon';
import { glyphs, type GlyphName } from './registry';

export interface GlyphIconProps extends GlyphArtProps {
  /** Glyph from the registry. */
  name: GlyphName;
}

/**
 * GlyphIcon — a glyph picked by name at run time. It bundles every glyph; when
 * the glyph is known up front, import its own icon (`PawIcon`) instead.
 */
export const GlyphIcon = forwardRef<SVGSVGElement, GlyphIconProps>(
  function GlyphIcon({ name, ...props }, ref) {
    return <GlyphArt ref={ref} {...props} definition={glyphs[name]} />;
  },
);
GlyphIcon.displayName = 'GlyphIcon';
