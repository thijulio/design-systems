import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const calendarGlyph = defineGlyph({
  name: 'calendar',
  layers: [
    {
      shapes: [
        'M6.5 5h11A2.5 2.5 0 0 1 20 7.5v10a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-10A2.5 2.5 0 0 1 6.5 5Z',
      ],
      accents: [
        'M4.2 7.5A2.3 2.3 0 0 1 6.5 5.2h11a2.3 2.3 0 0 1 2.3 2.3v2.3H4.2Z',
      ],
      lines: ['M4.4 10h15.2'],
      marks: [
        'M12 17.9s-2.7-1.4-2.7-3.3a1.5 1.5 0 0 1 2.7-.9 1.5 1.5 0 0 1 2.7.9c0 1.9-2.7 3.3-2.7 3.3Z',
      ],
    },
  ],
  strokes: ['M8.5 3v3.2', 'M15.5 3v3.2'],
});

export const CalendarIcon = createGlyphIcon(calendarGlyph, 'CalendarIcon');
