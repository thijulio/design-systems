import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const maleGlyph = defineGlyph({
  name: 'male',
  layers: [
    {
      shapes: ['M3.8 14a6.2 6.2 0 1 0 12.4 0a6.2 6.2 0 1 0 -12.4 0Z'],
      accents: ['M3.8 14a6.2 6.2 0 1 0 12.4 0a6.2 6.2 0 1 0 -12.4 0Z'],
      holes: ['M6.4 14a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0Z'],
    },
  ],
  strokes: ['M14.5 9.5 20 4', 'M15.2 4H20v4.8'],
});

export const MaleIcon = createGlyphIcon(maleGlyph, 'MaleIcon');
