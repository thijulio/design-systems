import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const cameraGlyph = defineGlyph({
  name: 'camera',
  layers: [
    {
      shapes: [
        'M4 9.5A2.5 2.5 0 0 1 6.5 7h1.2c.5 0 1-.3 1.3-.7l.7-1a2 2 0 0 1 1.7-.9h1.2a2 2 0 0 1 1.7.9l.7 1c.3.4.8.7 1.3.7h1.2A2.5 2.5 0 0 1 20 9.5v7.2a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.7Z',
      ],
      accents: ['M8.7 12.9a3.3 3.3 0 1 0 6.6 0a3.3 3.3 0 1 0 -6.6 0Z'],
      lines: ['M8.7 12.9a3.3 3.3 0 1 0 6.6 0a3.3 3.3 0 1 0 -6.6 0Z'],
      marks: ['M16.45 9.8a0.75 0.75 0 1 0 1.5 0a0.75 0.75 0 1 0 -1.5 0Z'],
    },
  ],
});

export const CameraIcon = createGlyphIcon(cameraGlyph, 'CameraIcon');
