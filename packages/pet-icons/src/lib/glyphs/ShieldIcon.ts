import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const shieldGlyph = defineGlyph({
  name: 'shield',
  layers: [
    {
      shapes: [
        'M12 3.2 18.3 5.5a2 2 0 0 1 1.3 1.9v4.2c0 4.5-3.2 7.6-7.6 9.2-4.4-1.6-7.6-4.7-7.6-9.2V7.4a2 2 0 0 1 1.3-1.9Z',
      ],
      accents: ['M12 3.9v16.2c4-1.5 6.9-4.3 6.9-8.5V7.4a1.3 1.3 0 0 0-.9-1.2Z'],
      lines: ['m8.7 12.2 2.3 2.3 4.3-4.7'],
    },
  ],
});

export const ShieldIcon = createGlyphIcon(shieldGlyph, 'ShieldIcon');
