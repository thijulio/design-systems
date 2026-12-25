import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const adoptionGlyph = defineGlyph({
  name: 'adoption',
  layers: [
    {
      shapes: [
        'M4.5 10.8 10.5 5a2.2 2.2 0 0 1 3 0l6 5.8V18a2.5 2.5 0 0 1-2.5 2.5H7A2.5 2.5 0 0 1 4.5 18Z',
      ],
      accents: [
        'M12 16.705S8.345 14.665 8.345 12.2A1.955 1.955 0 0 1 12 11.265 1.955 1.955 0 0 1 15.655 12.2C15.655 14.665 12 16.705 12 16.705Z',
      ],
      lines: [
        'M12 16.705S8.345 14.665 8.345 12.2A1.955 1.955 0 0 1 12 11.265 1.955 1.955 0 0 1 15.655 12.2C15.655 14.665 12 16.705 12 16.705Z',
      ],
    },
  ],
  strokes: ['M2.8 12.4l1.7-1.6', 'M21.2 12.4l-1.7-1.6'],
});

export const AdoptionIcon = createGlyphIcon(adoptionGlyph, 'AdoptionIcon');
