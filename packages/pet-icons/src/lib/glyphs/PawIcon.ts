import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const pawGlyph = defineGlyph({
  name: 'paw',
  layers: [
    {
      shapes: [
        'M12 12.2c2.8 0 5.2 2.3 5.2 4.9 0 1.8-1.3 3-3 3-.9 0-1.4-.3-2.2-.3s-1.3.3-2.2.3c-1.7 0-3-1.2-3-3 0-2.6 2.4-4.9 5.2-4.9Z',
        'M7.35 6.5a1.65 2.2 0 1 0 3.3 0a1.65 2.2 0 1 0 -3.3 0Z',
        'M13.35 6.5a1.65 2.2 0 1 0 3.3 0a1.65 2.2 0 1 0 -3.3 0Z',
        'M3.15 11.5a1.45 1.9 0 1 0 2.9 0a1.45 1.9 0 1 0 -2.9 0Z',
        'M17.95 11.5a1.45 1.9 0 1 0 2.9 0a1.45 1.9 0 1 0 -2.9 0Z',
      ],
      accents: [
        'M12 12.2c2.8 0 5.2 2.3 5.2 4.9 0 1.8-1.3 3-3 3-.9 0-1.4-.3-2.2-.3s-1.3.3-2.2.3c-1.7 0-3-1.2-3-3 0-2.6 2.4-4.9 5.2-4.9Z',
      ],
    },
  ],
});

export const PawIcon = createGlyphIcon(pawGlyph, 'PawIcon');
