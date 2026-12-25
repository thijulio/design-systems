import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const heartGlyph = defineGlyph({
  name: 'heart',
  layers: [
    {
      shapes: [
        'M12 20.3S3.7 15.7 3.7 9.7A4.7 4.7 0 0 1 12 6.8a4.7 4.7 0 0 1 8.3 2.9c0 6-8.3 10.6-8.3 10.6Z',
      ],
      accents: [
        'M12 20.3S3.7 15.7 3.7 9.7A4.7 4.7 0 0 1 12 6.8a4.7 4.7 0 0 1 8.3 2.9c0 6-8.3 10.6-8.3 10.6Z',
      ],
      lines: ['M7.2 9.9a1.9 1.9 0 0 1 1.7-1.9'],
    },
  ],
});

export const HeartIcon = createGlyphIcon(heartGlyph, 'HeartIcon');
