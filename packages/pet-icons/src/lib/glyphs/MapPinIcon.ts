import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const mapPinGlyph = defineGlyph({
  name: 'map-pin',
  layers: [
    {
      shapes: [
        'M12 21s-7.3-5.6-7.3-11a7.3 7.3 0 0 1 14.6 0c0 5.4-7.3 11-7.3 11Z',
      ],
      accents: ['M9.3 10a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0Z'],
      lines: ['M9.3 10a2.7 2.7 0 1 0 5.4 0a2.7 2.7 0 1 0 -5.4 0Z'],
    },
  ],
});

export const MapPinIcon = createGlyphIcon(mapPinGlyph, 'MapPinIcon');
