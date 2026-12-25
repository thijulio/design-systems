import { createRef } from 'react';
import { render, screen, within } from '@testing-library/react';
import { MediaCard, MediaCardSkeleton } from './MediaCard';
import styles from './MediaCard.module.css';

const photo = <img src="lamp.jpg" alt="Brass lamp on a desk" />;

describe('MediaCard', () => {
  it('is an article with its image and its title as a level 3 heading', () => {
    render(<MediaCard media={photo} title={<a href="#lamp">Brass lamp</a>} />);
    const card = within(screen.getByRole('article'));
    expect(
      card.getByRole('img', { name: 'Brass lamp on a desk' }),
    ).toBeInTheDocument();
    const heading = card.getByRole('heading', { level: 3 });
    expect(within(heading).getByRole('link')).toHaveTextContent('Brass lamp');
  });

  it('takes the heading level of the outline around it', () => {
    render(<MediaCard media={photo} title="Brass lamp" headingLevel={2} />);
    expect(screen.getByRole('heading', { level: 2 })).toBeInTheDocument();
  });

  it('reads the title before what surrounds the image', () => {
    render(
      <MediaCard
        media={photo}
        title="Brass lamp"
        description="Workshop, 1962"
        badge="Reserved"
        action={<button type="button">Save</button>}
        footer={<button type="button">More like this</button>}
      >
        <p>Rewired in June</p>
      </MediaCard>,
    );
    const text = screen.getByRole('article').textContent;
    expect(text).toBe(
      'Brass lampWorkshop, 1962Rewired in JuneMore like thisReservedSave',
    );
  });

  it('leaves out the slots it is not given', () => {
    render(<MediaCard media={photo} title="Brass lamp" />);
    const card = screen.getByRole('article');
    for (const slot of ['badge', 'action', 'description', 'footer']) {
      expect(card.querySelector(`.${styles[slot]}`)).toBeNull();
    }
  });

  it('holds the shape of the image, 6/5 unless told otherwise', () => {
    const { rerender } = render(<MediaCard media={photo} title="Lamp" />);
    const frame = () => screen.getByRole('img').parentElement;
    expect(frame()).toHaveStyle({ '--ds-media-card-ratio': '6/5' });
    rerender(<MediaCard media={photo} title="Lamp" mediaRatio="1/1" />);
    expect(frame()).toHaveStyle({ '--ds-media-card-ratio': '1/1' });
  });

  it('tints the card with the colour it is given, keeping other styles', () => {
    render(
      <MediaCard
        media={photo}
        title="Lamp"
        tint="rebeccapurple"
        style={{ order: 2 }}
      />,
    );
    expect(screen.getByRole('article')).toHaveStyle({
      '--ds-media-card-tint': 'rebeccapurple',
      order: 2,
    });
  });

  it('lifts only when interactive', () => {
    const { rerender } = render(<MediaCard media={photo} title="Lamp" />);
    expect(screen.getByRole('article')).not.toHaveClass(styles.interactive);
    rerender(<MediaCard media={photo} title="Lamp" interactive />);
    expect(screen.getByRole('article')).toHaveClass(styles.interactive);
  });

  it('forwards the ref, className and data attributes', () => {
    const ref = createRef<HTMLElement>();
    render(
      <MediaCard
        ref={ref}
        media={photo}
        title="Lamp"
        className="custom"
        data-testid="card"
      />,
    );
    expect(ref.current).toBe(screen.getByTestId('card'));
    expect(ref.current).toHaveClass('custom');
  });
});

describe('MediaCardSkeleton', () => {
  it('is hidden from assistive technology and holds the same shape', () => {
    render(<MediaCardSkeleton mediaRatio="4/3" data-testid="skeleton" />);
    const skeleton = screen.getByTestId('skeleton');
    expect(skeleton).toHaveAttribute('aria-hidden', 'true');
    expect(skeleton.querySelector(`.${styles.media}`)).toHaveStyle({
      '--ds-media-card-ratio': '4/3',
    });
  });
});
