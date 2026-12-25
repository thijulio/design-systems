import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const searchGlyph = defineGlyph({
  name: 'search',
  layers: [
    {
      shapes: ['M4.25 10.75a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0Z'],
      accents: ['M4.25 10.75a6.5 6.5 0 1 0 13 0a6.5 6.5 0 1 0 -13 0Z'],
      lines: ['M7.9 10.5a2.8 2.8 0 0 1 2.6-2.6'],
      holes: ['M6.65 10.75a4.1 4.1 0 1 0 8.2 0a4.1 4.1 0 1 0 -8.2 0Z'],
    },
  ],
  strokes: ['m15.6 15.6 4.9 4.9'],
});

export const SearchIcon = createGlyphIcon(searchGlyph, 'SearchIcon');
