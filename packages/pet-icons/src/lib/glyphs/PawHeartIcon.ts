import { createGlyphIcon } from '../GlyphIcon/createGlyphIcon';
import { defineGlyph } from '../GlyphIcon/renderGlyph';

export const pawHeartGlyph = defineGlyph({
  name: 'paw-heart',
  layers: [
    {
      shapes: [
        'M12 20.3S3.7 15.7 3.7 9.7A4.7 4.7 0 0 1 12 6.8a4.7 4.7 0 0 1 8.3 2.9c0 6-8.3 10.6-8.3 10.6Z',
      ],
      accents: [
        'M12 20.3S3.7 15.7 3.7 9.7A4.7 4.7 0 0 1 12 6.8a4.7 4.7 0 0 1 8.3 2.9c0 6-8.3 10.6-8.3 10.6Z',
      ],
      marks: [
        'M12 11.748C10.252 11.748 8.964 13.128 8.964 14.416 8.964 15.336 9.608 15.796 10.436 15.796 11.08 15.796 11.448 15.612 12 15.612S12.92 15.796 13.564 15.796C14.392 15.796 15.036 15.336 15.036 14.416 15.036 13.128 13.748 11.748 12 11.748Z',
        'M7.722 10.92a0.874 1.15 0 1 0 1.748 0a0.874 1.15 0 1 0 -1.748 0Z',
        'M9.792 9.356a0.92 1.242 0 1 0 1.84 0a0.92 1.242 0 1 0 -1.84 0Z',
        'M12.368 9.356a0.92 1.242 0 1 0 1.84 0a0.92 1.242 0 1 0 -1.84 0Z',
        'M14.53 10.92a0.874 1.15 0 1 0 1.748 0a0.874 1.15 0 1 0 -1.748 0Z',
      ],
    },
  ],
});

export const PawHeartIcon = createGlyphIcon(pawHeartGlyph, 'PawHeartIcon');
