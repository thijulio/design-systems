import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const homeGlyph = defineGlyph({
  name: 'home',
  layers: [
    {
      shapes: [
        'M4.5 10.8 10.5 5a2.2 2.2 0 0 1 3 0l6 5.8V18a2.5 2.5 0 0 1-2.5 2.5H7A2.5 2.5 0 0 1 4.5 18Z',
      ],
      accents: ['M9.6 20.3v-4.2a2.4 2.4 0 0 1 4.8 0v4.2Z'],
      lines: ['M9.6 20.3v-4.2a2.4 2.4 0 0 1 4.8 0v4.2'],
    },
  ],
  strokes: ['M2.8 12.4l1.7-1.6', 'M21.2 12.4l-1.7-1.6'],
});

export const HomeIcon = createGlyphIcon(homeGlyph, 'HomeIcon');
