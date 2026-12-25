import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const ballGlyph = defineGlyph({
  name: 'ball',
  layers: [
    {
      shapes: ['M3.7 12a8.3 8.3 0 1 0 16.6 0a8.3 8.3 0 1 0 -16.6 0Z'],
      accents: [
        'M6.1 6.2c2.9 3.3 2.9 8.3 0 11.6a8.3 8.3 0 0 1 0-11.6Z',
        'M17.9 6.2c-2.9 3.3-2.9 8.3 0 11.6a8.3 8.3 0 0 0 0-11.6Z',
      ],
      lines: [
        'M6.1 6.2c2.9 3.3 2.9 8.3 0 11.6',
        'M17.9 6.2c-2.9 3.3-2.9 8.3 0 11.6',
      ],
    },
  ],
});

export const BallIcon = createGlyphIcon(ballGlyph, 'BallIcon');
