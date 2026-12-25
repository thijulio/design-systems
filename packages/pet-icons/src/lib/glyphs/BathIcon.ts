import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const bathGlyph = defineGlyph({
  name: 'bath',
  layers: [
    {
      shapes: [
        'M4 12h16c.5 0 .8.4.8.9 0 4-2.6 6.7-6.3 6.7h-5C5.8 19.6 3.2 16.9 3.2 12.9c0-.5.3-.9.8-.9Z',
      ],
      accents: [
        'M4 12h16c.5 0 .8.4.8.9 0 4-2.6 6.7-6.3 6.7h-5C5.8 19.6 3.2 16.9 3.2 12.9c0-.5.3-.9.8-.9Z',
      ],
    },
  ],
  strokes: [
    'M7.7 19.5 7 21.2',
    'M16.3 19.5l.7 1.7',
    'M6.1 7.7a1.5 1.5 0 1 0 3 0a1.5 1.5 0 1 0 -3 0Z',
    'M10.2 5.3a2.1 2.1 0 1 0 4.2 0a2.1 2.1 0 1 0 -4.2 0Z',
    'M15.1 8.6a1.2 1.2 0 1 0 2.4 0a1.2 1.2 0 1 0 -2.4 0Z',
  ],
});

export const BathIcon = createGlyphIcon(bathGlyph, 'BathIcon');
