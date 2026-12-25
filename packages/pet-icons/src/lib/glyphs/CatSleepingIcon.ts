import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const catSleepingGlyph = defineGlyph({
  name: 'cat-sleeping',
  layers: [
    {
      shapes: [
        'M12 13c.8-2.3 2.6-3.7 4.8-3.7 2.9 0 4.7 2.5 4.7 5.6 0 3.2-2 4.9-5 4.9H9Z',
      ],
      accents: [
        'M12 13c.8-2.3 2.6-3.7 4.8-3.7 2.9 0 4.7 2.5 4.7 5.6 0 .8-.1 1.5-.3 2.1-2-1.6-4.3-1.5-7.2.2Z',
      ],
      lines: ['M21 17.2c-1.7-1.5-3.8-1.5-5.6-.2'],
    },
    {
      shapes: [
        'M3.12 9.192c0 -0.68 0.748 -1.02 1.292 -0.544L6.928 11.164c1.088 -0.238 2.176 -0.238 3.264 0l2.516 -2.516c0.544 -0.476 1.292 -0.136 1.292 0.544v4.284c0.272 0.544 0.408 1.088 0.408 1.632 0 2.72 -2.652 4.692 -5.848 4.692s-5.848 -1.972 -5.848 -4.692c0 -0.544 0.136 -1.088 0.408 -1.632Z',
      ],
      accents: [
        'M4.412 10.416 6.452 12.32C5.432 12.728 4.752 13.272 4.412 13.884Z',
        'M12.708 10.416 10.668 12.32c1.02 0.408 1.7 0.952 2.04 1.564Z',
      ],
      lines: ['M5 15q1.2.5 2.4 0', 'M9.7 15q1.2.5 2.4 0'],
    },
  ],
  strokes: ['M16.3 2.9h3.5l-3.5 3.6h3.5'],
});

export const CatSleepingIcon = createGlyphIcon(
  catSleepingGlyph,
  'CatSleepingIcon',
);
