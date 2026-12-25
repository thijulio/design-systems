import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const vaccineGlyph = defineGlyph({
  name: 'vaccine',
  layers: [
    {
      shapes: [
        'M14.7 5.7 18.3 9.3 10.3 17.3a2 2 0 0 1-2.8 0l-.8-.8a2 2 0 0 1 0-2.8Z',
      ],
      accents: [
        'M11.2 9.2 14.8 12.8 10.3 17.3a2 2 0 0 1-2.8 0l-.8-.8a2 2 0 0 1 0-2.8Z',
      ],
      lines: ['M12.2 8.7l1.5 1.5', 'M9.7 11.2l1.5 1.5'],
    },
  ],
  strokes: ['M7 17l-3.7 3.7', 'M16.5 7.5l2.7-2.7', 'M17 2.8l4.2 4.2'],
});

export const VaccineIcon = createGlyphIcon(vaccineGlyph, 'VaccineIcon');
