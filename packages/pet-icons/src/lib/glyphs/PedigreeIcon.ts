import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const pedigreeGlyph = defineGlyph({
  name: 'pedigree',
  layers: [
    {
      shapes: [
        'M6.5 3.3h11a2.2 2.2 0 0 1 2.2 2.2v13a2.2 2.2 0 0 1-2.2 2.2h-11a2.2 2.2 0 0 1-2.2-2.2v-13a2.2 2.2 0 0 1 2.2-2.2Z',
      ],
      accents: [
        'M6.5 3.3h11a2.2 2.2 0 0 1 2.2 2.2v13a2.2 2.2 0 0 1-2.2 2.2h-11a2.2 2.2 0 0 1-2.2-2.2v-13a2.2 2.2 0 0 1 2.2-2.2Z',
      ],
      lines: ['M8.3 17h7.4'],
      marks: [
        'M12 8.93C10.195 8.93 8.865 10.355 8.865 11.685 8.865 12.635 9.53 13.11 10.385 13.11 11.05 13.11 11.43 12.92 12 12.92S12.95 13.11 13.615 13.11C14.47 13.11 15.135 12.635 15.135 11.685 15.135 10.355 13.805 8.93 12 8.93Z',
        'M7.582 8.075a0.902 1.188 0 1 0 1.805 0a0.902 1.188 0 1 0 -1.805 0Z',
        'M9.72 6.46a0.95 1.282 0 1 0 1.9 0a0.95 1.282 0 1 0 -1.9 0Z',
        'M12.38 6.46a0.95 1.282 0 1 0 1.9 0a0.95 1.282 0 1 0 -1.9 0Z',
        'M14.613 8.075a0.902 1.188 0 1 0 1.805 0a0.902 1.188 0 1 0 -1.805 0Z',
      ],
    },
  ],
});

export const PedigreeIcon = createGlyphIcon(pedigreeGlyph, 'PedigreeIcon');
