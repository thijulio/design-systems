import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const scissorsGlyph = defineGlyph({
  name: 'scissors',
  layers: [
    {
      shapes: ['M3.7 17.5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z'],
      accents: ['M3.7 17.5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z'],
      holes: ['M5.4 17.5a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0Z'],
    },
    {
      shapes: ['M14.3 17.5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z'],
      accents: ['M14.3 17.5a3 3 0 1 0 6 0a3 3 0 1 0 -6 0Z'],
      holes: ['M16 17.5a1.3 1.3 0 1 0 2.6 0a1.3 1.3 0 1 0 -2.6 0Z'],
    },
  ],
  strokes: ['M8.3 15 16.7 3.5', 'M15.7 15 7.3 3.5'],
});

export const ScissorsIcon = createGlyphIcon(scissorsGlyph, 'ScissorsIcon');
