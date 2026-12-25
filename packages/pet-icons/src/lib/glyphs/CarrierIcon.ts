import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const carrierGlyph = defineGlyph({
  name: 'carrier',
  layers: [
    {
      shapes: [
        'M7.5 7.5h9c1.2 0 2.2.8 2.5 1.9l1.4 7.7c.3 1.7-.9 3.1-2.6 3.1H6.2c-1.7 0-2.9-1.4-2.6-3.1L5 9.4c.3-1.1 1.3-1.9 2.5-1.9Z',
      ],
      accents: [
        'M7.5 7.5h9c1.2 0 2.2.8 2.5 1.9l1.4 7.7c.3 1.7-.9 3.1-2.6 3.1H6.2c-1.7 0-2.9-1.4-2.6-3.1L5 9.4c.3-1.1 1.3-1.9 2.5-1.9Z',
      ],
      marks: [
        'M8.34 10.324c0 -0.46 0.506 -0.69 0.874 -0.368L10.916 11.658c0.736 -0.161 1.472 -0.161 2.208 0l1.702 -1.702c0.368 -0.322 0.874 -0.092 0.874 0.368v2.898c0.184 0.368 0.276 0.736 0.276 1.104 0 1.84 -1.794 3.174 -3.956 3.174s-3.956 -1.334 -3.956 -3.174c0 -0.368 0.092 -0.736 0.276 -1.104Z',
      ],
    },
  ],
  strokes: ['M8.7 7.3V6a2.3 2.3 0 0 1 2.3-2.3h2A2.3 2.3 0 0 1 15.3 6v1.3'],
});

export const CarrierIcon = createGlyphIcon(carrierGlyph, 'CarrierIcon');
