import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const vetGlyph = defineGlyph({
  name: 'vet',
  layers: [
    {
      shapes: [
        'M10.5 3.7h3a1.8 1.8 0 0 1 1.8 1.8v3.2h3.2a1.8 1.8 0 0 1 1.8 1.8v3a1.8 1.8 0 0 1-1.8 1.8h-3.2v3.2a1.8 1.8 0 0 1-1.8 1.8h-3a1.8 1.8 0 0 1-1.8-1.8v-3.2H5.5a1.8 1.8 0 0 1-1.8-1.8v-3a1.8 1.8 0 0 1 1.8-1.8h3.2V5.5a1.8 1.8 0 0 1 1.8-1.8Z',
      ],
      accents: [
        'M10.5 3.7h3a1.8 1.8 0 0 1 1.8 1.8v3.2h3.2a1.8 1.8 0 0 1 1.8 1.8v3a1.8 1.8 0 0 1-1.8 1.8h-3.2v3.2a1.8 1.8 0 0 1-1.8 1.8h-3a1.8 1.8 0 0 1-1.8-1.8v-3.2H5.5a1.8 1.8 0 0 1-1.8-1.8v-3a1.8 1.8 0 0 1 1.8-1.8h3.2V5.5a1.8 1.8 0 0 1 1.8-1.8Z',
      ],
      marks: [
        'M12 14.346S9.334 12.858 9.334 11.06A1.426 1.426 0 0 1 12 10.378 1.426 1.426 0 0 1 14.666 11.06C14.666 12.858 12 14.346 12 14.346Z',
      ],
    },
  ],
});

export const VetIcon = createGlyphIcon(vetGlyph, 'VetIcon');
