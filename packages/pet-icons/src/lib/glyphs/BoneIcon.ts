import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const boneGlyph = defineGlyph({
  name: 'bone',
  layers: [
    {
      shapes: [
        'M14.3 6.5a2.7 2.7 0 1 1 5-1.8 2.7 2.7 0 1 1-1.8 5L9.7 17.5a2.7 2.7 0 1 1-5 1.8 2.7 2.7 0 1 1 1.8-5Z',
      ],
      accents: ['M8.2 13.3 13.3 8.2 15.8 10.7 10.7 15.8Z'],
    },
  ],
});

export const BoneIcon = createGlyphIcon(boneGlyph, 'BoneIcon');
