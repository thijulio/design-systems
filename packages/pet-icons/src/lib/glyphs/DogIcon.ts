import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const dogGlyph = defineGlyph({
  name: 'dog',
  layers: [
    {
      shapes: [
        'M7.9 5.5C6.5 4.3 4.6 4.5 3.6 6 2.4 7.9 2.2 10.5 2.8 12.7c.3 1.2 1.8 1.5 2.6.6L6.9 11.4Z',
        'M16.1 5.5c1.4-1.2 3.3-1 4.3.5 1.2 1.9 1.4 4.5.8 6.7-.3 1.2-1.8 1.5-2.6.6L17.1 11.4Z',
      ],
      accents: [
        'M7.9 5.5C6.5 4.3 4.6 4.5 3.6 6 2.4 7.9 2.2 10.5 2.8 12.7c.3 1.2 1.8 1.5 2.6.6L6.9 11.4Z',
        'M16.1 5.5c1.4-1.2 3.3-1 4.3.5 1.2 1.9 1.4 4.5.8 6.7-.3 1.2-1.8 1.5-2.6.6L17.1 11.4Z',
      ],
    },
    {
      shapes: [
        'M7.9 5.5C9.1 4.7 10.5 4.3 12 4.3s2.9.4 4.1 1.2L17.4 12.4c.3 1 .4 1.9.4 2.6 0 3-2.6 5-5.8 5s-5.8-2-5.8-5c0-.7.1-1.6.4-2.6Z',
      ],
      marks: [
        'M8.4 10.8a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z',
        'M13.6 10.8a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z',
        'M10.6 13.8h2.8c.9 0 1.3 1 .7 1.6l-1.4 1.3c-.4.4-1 .4-1.4 0l-1.4-1.3c-.6-.6-.2-1.6.7-1.6Z',
      ],
    },
  ],
});

export const DogIcon = createGlyphIcon(dogGlyph, 'DogIcon');
