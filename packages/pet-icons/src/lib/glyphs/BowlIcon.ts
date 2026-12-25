import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const bowlGlyph = defineGlyph({
  name: 'bowl',
  layers: [
    {
      shapes: [
        'M6.3 11.5h11.4c.6 0 1 .4 1.2.9l1.7 5.7c.3 1-.4 1.9-1.4 1.9H4.8c-1 0-1.7-.9-1.4-1.9l1.7-5.7c.2-.5.6-.9 1.2-.9Z',
      ],
      accents: [
        'M6.3 11.5h11.4c.6 0 1 .4 1.2.9l1.7 5.7c.3 1-.4 1.9-1.4 1.9H4.8c-1 0-1.7-.9-1.4-1.9l1.7-5.7c.2-.5.6-.9 1.2-.9Z',
      ],
      lines: ['M9.7 15.8h4.6'],
    },
  ],
  strokes: [
    'M7 11.3c0-1.7 1.3-2.9 2.7-2.7.4-1.5 1.4-2.3 2.6-2.3s2.2.8 2.5 2.1c1.4-.2 2.5 1.1 2.5 2.9',
  ],
});

export const BowlIcon = createGlyphIcon(bowlGlyph, 'BowlIcon');
