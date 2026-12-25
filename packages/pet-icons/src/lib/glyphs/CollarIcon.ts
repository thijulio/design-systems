import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const collarGlyph = defineGlyph({
  name: 'collar',
  layers: [
    {
      shapes: [
        'M3.4 8.3a8.6 5 0 1 0 17.2 0a8.6 5 0 1 0 -17.2 0ZM6 6.9a6 2.5 0 1 0 12 0a6 2.5 0 1 0 -12 0Z',
      ],
      evenOdd: true,
    },
    {
      shapes: [
        'M12 20.865S7.485 18.345 7.485 15.3A2.415 2.415 0 0 1 12 14.145 2.415 2.415 0 0 1 16.515 15.3C16.515 18.345 12 20.865 12 20.865Z',
      ],
      accents: [
        'M12 20.865S7.485 18.345 7.485 15.3A2.415 2.415 0 0 1 12 14.145 2.415 2.415 0 0 1 16.515 15.3C16.515 18.345 12 20.865 12 20.865Z',
      ],
    },
  ],
});

export const CollarIcon = createGlyphIcon(collarGlyph, 'CollarIcon');
