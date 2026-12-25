import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const yarnGlyph = defineGlyph({
  name: 'yarn',
  layers: [
    {
      shapes: ['M3.7 10.8a7.3 7.3 0 1 0 14.6 0a7.3 7.3 0 1 0 -14.6 0Z'],
      accents: ['M4.2 11.8c4.3-1.7 9-.9 12.9 2.7a7.3 7.3 0 0 1-12.9-2.7Z'],
      lines: ['M5.7 7.5c4-1 8.5 0 12.2 3', 'M4 11.7c4.3-1.6 8.8-.8 12.7 2.6'],
    },
  ],
  strokes: ['M11 18.1c2.6 0 3.9 2.6 6.3 2.6 1.5 0 2.7-.7 3.5-1.9'],
});

export const YarnIcon = createGlyphIcon(yarnGlyph, 'YarnIcon');
