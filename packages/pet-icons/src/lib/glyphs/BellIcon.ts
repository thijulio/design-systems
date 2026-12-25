import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const bellGlyph = defineGlyph({
  name: 'bell',
  layers: [
    {
      shapes: [
        'M12 3.7a5.8 5.8 0 0 0-5.8 5.8c0 3.9-1.7 5-1.7 6.4 0 .7.5 1.1 1.2 1.1h12.6c.7 0 1.2-.4 1.2-1.1 0-1.4-1.7-2.5-1.7-6.4A5.8 5.8 0 0 0 12 3.7Z',
      ],
      accents: [
        'M12 3.7a5.8 5.8 0 0 0-5.8 5.8c0 3.9-1.7 5-1.7 6.4 0 .7.5 1.1 1.2 1.1h12.6c.7 0 1.2-.4 1.2-1.1 0-1.4-1.7-2.5-1.7-6.4A5.8 5.8 0 0 0 12 3.7Z',
      ],
      lines: ['M9.2 9.4a2.8 2.8 0 0 1 2.3-2.7'],
    },
  ],
  strokes: ['M12 3.7V2.5', 'M10 20a2.4 2.4 0 0 0 4 0'],
});

export const BellIcon = createGlyphIcon(bellGlyph, 'BellIcon');
