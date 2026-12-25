import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const catGlyph = defineGlyph({
  name: 'cat',
  layers: [
    {
      shapes: [
        'M4 4.4c0-1 1.1-1.5 1.9-.8L9.6 7.3c1.6-.35 3.2-.35 4.8 0l3.7-3.7c.8-.7 1.9-.2 1.9.8v6.3c.4.8.6 1.6.6 2.4 0 4-3.9 6.9-8.6 6.9s-8.6-2.9-8.6-6.9c0-.8.2-1.6.6-2.4Z',
      ],
      accents: [
        'M5.9 6.2 8.9 9C7.4 9.6 6.4 10.4 5.9 11.3Z',
        'M18.1 6.2 15.1 9c1.5.6 2.5 1.4 3 2.3Z',
      ],
      marks: [
        'M7.5 13a1 1.3 0 1 0 2 0a1 1.3 0 1 0 -2 0Z',
        'M14.5 13a1 1.3 0 1 0 2 0a1 1.3 0 1 0 -2 0Z',
        'M10.9 15h2.2c.5 0 .7.6.4.9l-1 1c-.3.3-.7.3-1 0l-1-1c-.3-.3-.1-.9.4-.9Z',
      ],
    },
  ],
});

export const CatIcon = createGlyphIcon(catGlyph, 'CatIcon');
