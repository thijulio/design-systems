import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import * as entry from '../../index';
import { GlyphIcon } from './GlyphIcon';
import { GLYPH_NAMES } from './registry';

const svgOf = (container: HTMLElement) => {
  const svg = container.querySelector('svg');
  if (!svg) throw new Error('no svg rendered');
  return svg;
};

/** Markup without the per-instance ids, to compare two renders. */
const drawing = (container: HTMLElement) =>
  svgOf(container).innerHTML.replace(/pet-icon-\w+/g, 'id');

const componentName = (name: string) =>
  `${name.replace(/(^|-)(\w)/g, (_, _dash, letter) => letter.toUpperCase())}Icon`;

describe('GlyphIcon', () => {
  it('is decorative without a label', () => {
    const { container } = render(<GlyphIcon name="paw" />);
    expect(svgOf(container)).toHaveAttribute('aria-hidden', 'true');
    expect(svgOf(container)).not.toHaveAttribute('role');
  });

  it('is a named image with a label', () => {
    render(<GlyphIcon name="vaccine" label="Vaccinated" />);
    expect(screen.getByRole('img', { name: 'Vaccinated' })).not.toHaveAttribute(
      'aria-hidden',
    );
  });

  it('draws in currentColor at the requested size', () => {
    const { container } = render(<GlyphIcon name="bone" size={32} />);
    expect(svgOf(container)).toHaveAttribute('width', '32');
    expect(svgOf(container)).toHaveAttribute('stroke', 'currentColor');
  });

  it('tints duotone, and only duotone, with the accent', () => {
    const tinted = (variant: 'line' | 'duotone' | 'solid') =>
      render(
        <GlyphIcon name="bowl" variant={variant} />,
      ).container.innerHTML.includes('var(--ds-pet-icon-accent');
    expect(tinted('duotone')).toBe(true);
    expect(tinted('line')).toBe(false);
    expect(tinted('solid')).toBe(false);
  });

  it('keeps mask ids unique per instance', () => {
    const { container } = render(
      <>
        <GlyphIcon name="cat-and-dog" variant="solid" />
        <GlyphIcon name="cat-and-dog" variant="solid" />
      </>,
    );
    const ids = [...container.querySelectorAll('[id]')].map((el) => el.id);
    expect(ids.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('forwards ref', () => {
    const ref = createRef<SVGSVGElement>();
    const { container } = render(<GlyphIcon name="yarn" ref={ref} />);
    expect(ref.current).toBe(svgOf(container));
  });
});

describe('glyph registry', () => {
  it.each(GLYPH_NAMES)('%s draws in every variant', (name) => {
    for (const variant of ['line', 'duotone', 'solid'] as const) {
      const { container, unmount } = render(
        <GlyphIcon name={name} variant={variant} />,
      );
      expect(container.querySelectorAll('path').length).toBeGreaterThan(0);
      expect(drawing(container)).not.toMatch(/NaN|undefined|null/);
      unmount();
    }
  });

  it.each(GLYPH_NAMES)('%s has its own exported icon', (name) => {
    const Own = (entry as unknown as Record<string, typeof entry.PawIcon>)[
      componentName(name)
    ];
    expect(Own?.displayName).toBe(componentName(name));
    const own = render(<Own />);
    const picked = render(<GlyphIcon name={name} />);
    expect(drawing(own.container)).toBe(drawing(picked.container));
    expect(svgOf(own.container)).toHaveAttribute('data-icon', name);
  });
});
