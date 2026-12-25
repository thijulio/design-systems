import { createRef } from 'react';
import { render, screen } from '@testing-library/react';
import * as entry from '../../index';
import { BreedIcon } from './BreedIcon';
import { BREED_NAMES, breeds } from './registry';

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

describe('BreedIcon', () => {
  it('is decorative without a label', () => {
    const { container } = render(<BreedIcon breed="beagle" />);
    expect(svgOf(container)).toHaveAttribute('aria-hidden', 'true');
    expect(svgOf(container)).not.toHaveAttribute('role');
  });

  it('is a named image with a label', () => {
    render(<BreedIcon breed="beagle" label="Beagle" />);
    expect(screen.getByRole('img', { name: 'Beagle' })).not.toHaveAttribute(
      'aria-hidden',
    );
  });

  it('renders at the requested size, keeping consumer classes', () => {
    const { container } = render(
      <BreedIcon breed="bengal" size={96} className="mine" />,
    );
    expect(svgOf(container)).toHaveAttribute('width', '96');
    expect(svgOf(container)).toHaveAttribute('height', '96');
    expect(svgOf(container)).toHaveClass('mine');
  });

  it('paints the chosen coat', () => {
    const { container } = render(<BreedIcon breed="bengal" coat="silver" />);
    expect(drawing(container)).toContain(breeds.bengal.coats.silver[0]);
    expect(drawing(container)).not.toContain(breeds.bengal.coats.golden[0]);
  });

  it('falls back to the first coat for a missing or unknown one', () => {
    const first = render(<BreedIcon breed="pug" coat="apricot" />);
    const missing = render(<BreedIcon breed="pug" />);
    const unknown = render(<BreedIcon breed="pug" coat="toString" />);
    expect(drawing(missing.container)).toBe(drawing(first.container));
    expect(drawing(unknown.container)).toBe(drawing(first.container));
  });

  it('draws the backdrop only in color, and only when wanted', () => {
    const tile = (props: Partial<Parameters<typeof BreedIcon>[0]>) =>
      render(<BreedIcon breed="pug" {...props} />).container.querySelector(
        'rect',
      );
    expect(tile({})).not.toBeNull();
    expect(tile({ backdrop: false })).toBeNull();
    expect(tile({ variant: 'tone' })).toBeNull();
    expect(tile({ variant: 'line' })).toBeNull();
  });

  it.each(['tone', 'line'] as const)(
    'draws %s as a single currentColor area',
    (variant) => {
      const { container } = render(
        <BreedIcon breed="calico" variant={variant} />,
      );
      const painted = [...svgOf(container).children].filter(
        (el) => el.tagName !== 'mask',
      );
      expect(painted).toHaveLength(1);
      expect(painted[0]).toHaveAttribute('fill', 'currentColor');
    },
  );

  it('thickens the outline of small line icons', () => {
    const small = render(<BreedIcon breed="pug" variant="line" size={24} />);
    const large = render(<BreedIcon breed="pug" variant="line" size={96} />);
    expect(drawing(small.container)).toContain('stroke-width="4"');
    expect(drawing(large.container)).toContain('stroke-width="2.2"');
  });

  it('keeps ids unique per instance and every reference resolvable', () => {
    const { container } = render(
      <>
        <BreedIcon breed="dalmatian" variant="line" />
        <BreedIcon breed="dalmatian" variant="line" />
      </>,
    );
    const ids = [...container.querySelectorAll('[id]')].map((el) => el.id);
    expect(ids.length).toBeGreaterThan(0);
    expect(new Set(ids).size).toBe(ids.length);
    const references = [
      ...container.innerHTML.matchAll(/url\(#([^)]+)\)/g),
    ].map((match) => match[1]);
    expect(references.length).toBeGreaterThan(0);
    for (const reference of references) expect(ids).toContain(reference);
  });

  it('forwards ref', () => {
    const ref = createRef<SVGSVGElement>();
    const { container } = render(<BreedIcon breed="maltese" ref={ref} />);
    expect(ref.current).toBe(svgOf(container));
  });
});

describe('breed registry', () => {
  it.each(BREED_NAMES)('%s draws every coat in every variant', (name) => {
    expect(breeds[name].name).toBe(name);
    for (const coat of Object.keys(breeds[name].coats)) {
      for (const variant of ['color', 'tone', 'line'] as const) {
        const { container, unmount } = render(
          <BreedIcon breed={name} coat={coat} variant={variant} />,
        );
        expect(container.querySelectorAll('path').length).toBeGreaterThan(5);
        expect(drawing(container)).not.toMatch(/NaN|undefined|null/);
        // Stray text inside an svg is invisible, so a broken template hides.
        expect(svgOf(container).textContent).toBe('');
        unmount();
      }
    }
  });

  it.each(BREED_NAMES)('%s has its own exported icon', (name) => {
    const exported = (entry as unknown as Record<string, typeof entry.PugIcon>)[
      componentName(name)
    ];
    expect(exported?.displayName).toBe(componentName(name));
    const Own = exported;
    const own = render(<Own />);
    const picked = render(<BreedIcon breed={name} />);
    expect(drawing(own.container)).toBe(drawing(picked.container));
  });
});
