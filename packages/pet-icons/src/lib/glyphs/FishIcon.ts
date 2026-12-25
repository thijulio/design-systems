import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const fishGlyph = defineGlyph({
  name: 'fish',
  layers: [
    {
      shapes: [
        'M14 12l4.9-3.9c.7-.5 1.6 0 1.5.9L19.9 12l.5 3c.1.9-.8 1.4-1.5.9Z',
      ],
      accents: [
        'M14 12l4.9-3.9c.7-.5 1.6 0 1.5.9L19.9 12l.5 3c.1.9-.8 1.4-1.5.9Z',
      ],
    },
    {
      shapes: [
        'M16.2 12c-1.9 3.4-4.6 5.2-7.6 5.2-2.6 0-4.7-1.5-5.9-4.3a2.2 2.2 0 0 1 0-1.8c1.2-2.8 3.3-4.3 5.9-4.3 3 0 5.7 1.8 7.6 5.2Z',
      ],
      lines: ['M10.3 9.7c1 1.5 1 3.1 0 4.6'],
      marks: ['M5.7 11a0.9 0.9 0 1 0 1.8 0a0.9 0.9 0 1 0 -1.8 0Z'],
    },
  ],
});

export const FishIcon = createGlyphIcon(fishGlyph, 'FishIcon');
