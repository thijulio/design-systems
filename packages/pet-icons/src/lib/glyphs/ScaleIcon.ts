import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const scaleGlyph = defineGlyph({
  name: 'scale',
  layers: [
    {
      shapes: [
        'M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Z',
      ],
      accents: [
        'M7 4h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Z',
      ],
      lines: ['M6.9 12.7a5.1 5.1 0 0 1 10.2 0Z', 'M12 12.5v-2.1'],
    },
  ],
});

export const ScaleIcon = createGlyphIcon(scaleGlyph, 'ScaleIcon');
