import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const femaleGlyph = defineGlyph({
  name: 'female',
  layers: [
    {
      shapes: ['M5.8 9.2a6.2 6.2 0 1 0 12.4 0a6.2 6.2 0 1 0 -12.4 0Z'],
      accents: ['M5.8 9.2a6.2 6.2 0 1 0 12.4 0a6.2 6.2 0 1 0 -12.4 0Z'],
      holes: ['M8.4 9.2a3.6 3.6 0 1 0 7.2 0a3.6 3.6 0 1 0 -7.2 0Z'],
    },
  ],
  strokes: ['M12 15.5V21.5', 'M9 18.7h6'],
});

export const FemaleIcon = createGlyphIcon(femaleGlyph, 'FemaleIcon');
