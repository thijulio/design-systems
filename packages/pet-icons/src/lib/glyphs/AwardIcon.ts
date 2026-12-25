import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const awardGlyph = defineGlyph({
  name: 'award',
  layers: [
    {
      shapes: [
        'M8.3 13 6.8 20.3c-.1.7.6 1.2 1.2.9l4-2 4 2c.6.3 1.3-.2 1.2-.9L15.7 13Z',
      ],
    },
    {
      shapes: ['M5.8 9a6.2 6.2 0 1 0 12.4 0a6.2 6.2 0 1 0 -12.4 0Z'],
      accents: ['M5.8 9a6.2 6.2 0 1 0 12.4 0a6.2 6.2 0 1 0 -12.4 0Z'],
      marks: [
        'M12 8.76C10.29 8.76 9.03 10.11 9.03 11.37 9.03 12.27 9.66 12.72 10.47 12.72 11.1 12.72 11.46 12.54 12 12.54S12.9 12.72 13.53 12.72C14.34 12.72 14.97 12.27 14.97 11.37 14.97 10.11 13.71 8.76 12 8.76Z',
        'M7.815 7.95a0.855 1.125 0 1 0 1.71 0a0.855 1.125 0 1 0 -1.71 0Z',
        'M9.84 6.42a0.9 1.215 0 1 0 1.8 0a0.9 1.215 0 1 0 -1.8 0Z',
        'M12.36 6.42a0.9 1.215 0 1 0 1.8 0a0.9 1.215 0 1 0 -1.8 0Z',
        'M14.475 7.95a0.855 1.125 0 1 0 1.71 0a0.855 1.125 0 1 0 -1.71 0Z',
      ],
    },
  ],
});

export const AwardIcon = createGlyphIcon(awardGlyph, 'AwardIcon');
