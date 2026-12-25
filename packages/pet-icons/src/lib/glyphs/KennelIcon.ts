import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const kennelGlyph = defineGlyph({
  name: 'kennel',
  layers: [
    {
      shapes: [
        'M5 10.5 12 4.7l7 5.8v7.7a2.3 2.3 0 0 1-2.3 2.3H7.3A2.3 2.3 0 0 1 5 18.2Z',
      ],
      accents: [
        'M5 10.5 12 4.7l7 5.8v7.7a2.3 2.3 0 0 1-2.3 2.3H7.3A2.3 2.3 0 0 1 5 18.2Z',
      ],
      marks: ['M8.3 20.5v-4.6a3.7 3.7 0 0 1 7.4 0v4.6Z'],
      holes: ['M8.3 20h7.4v2.5H8.3Z'],
    },
  ],
  strokes: ['M2.7 12.3 10.7 5a2 2 0 0 1 2.6 0l8 7.3'],
});

export const KennelIcon = createGlyphIcon(kennelGlyph, 'KennelIcon');
