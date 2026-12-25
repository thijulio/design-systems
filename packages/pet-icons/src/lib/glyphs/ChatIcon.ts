import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const chatGlyph = defineGlyph({
  name: 'chat',
  layers: [
    {
      shapes: [
        'M12 4.2c4.7 0 8.5 3.3 8.5 7.5s-3.8 7.5-8.5 7.5c-1.1 0-2.1-.2-3.1-.5L4.9 20.2l1-3.6c-1.5-1.3-2.4-3-2.4-4.9 0-4.2 3.8-7.5 8.5-7.5Z',
      ],
      accents: [
        'M12 15.7s-3.7-1.9-3.7-4.5a2.05 2.05 0 0 1 3.7-1.2 2.05 2.05 0 0 1 3.7 1.2c0 2.6-3.7 4.5-3.7 4.5Z',
      ],
      lines: [
        'M12 15.7s-3.7-1.9-3.7-4.5a2.05 2.05 0 0 1 3.7-1.2 2.05 2.05 0 0 1 3.7 1.2c0 2.6-3.7 4.5-3.7 4.5Z',
      ],
    },
  ],
});

export const ChatIcon = createGlyphIcon(chatGlyph, 'ChatIcon');
