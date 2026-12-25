import { createRef } from 'react';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { Carousel } from './Carousel';
import styles from './Carousel.module.css';

function stubLayout(scrollWidth: number, clientWidth: number) {
  jest
    .spyOn(Element.prototype, 'scrollWidth', 'get')
    .mockReturnValue(scrollWidth);
  jest
    .spyOn(Element.prototype, 'clientWidth', 'get')
    .mockReturnValue(clientWidth);
}

describe('Carousel', () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it('renders labelled previous and next controls before the track', () => {
    render(
      <Carousel
        previousLabel="Previous slides"
        nextLabel="Next slides"
        data-testid="carousel"
      >
        <p>Slide</p>
      </Carousel>,
    );
    const root = screen.getByTestId('carousel');
    const previous = screen.getByRole('button', { name: 'Previous slides' });
    const next = screen.getByRole('button', { name: 'Next slides' });
    expect(Array.from(root.children)).toEqual([
      previous,
      next,
      screen.getByText('Slide').parentElement,
    ]);
    expect(previous).toHaveAttribute('type', 'button');
    expect(previous.querySelector('svg')).toHaveAttribute('aria-hidden');
  });

  describe('paged mode', () => {
    it('calls the handlers and puts the test ids on the controls', () => {
      const onPrevious = jest.fn();
      const onNext = jest.fn();
      render(
        <Carousel
          previousLabel="Previous"
          nextLabel="Next"
          onPrevious={onPrevious}
          onNext={onNext}
          previousTestId="prev"
          nextTestId="next"
        >
          <p>Page</p>
        </Carousel>,
      );
      fireEvent.click(screen.getByTestId('next'));
      fireEvent.click(screen.getByTestId('prev'));
      expect(onNext).toHaveBeenCalledTimes(1);
      expect(onPrevious).toHaveBeenCalledTimes(1);
      const track = screen.getByText('Page').parentElement;
      expect(track).toHaveClass(styles.track);
      expect(track).not.toHaveClass(styles.scroll);
      expect(track).not.toHaveAttribute('tabindex');
    });

    it('natively disables the controls the caller disables', () => {
      const onPrevious = jest.fn();
      render(
        <Carousel
          previousLabel="Previous"
          nextLabel="Next"
          onPrevious={onPrevious}
          onNext={jest.fn()}
          previousDisabled
        >
          <p>Page</p>
        </Carousel>,
      );
      const previous = screen.getByRole('button', { name: 'Previous' });
      expect(previous).toBeDisabled();
      fireEvent.click(previous);
      expect(onPrevious).not.toHaveBeenCalled();
      expect(screen.getByRole('button', { name: 'Next' })).toBeEnabled();
    });

    it('marks a control without a handler unavailable instead of leaving it dead', () => {
      render(
        <Carousel previousLabel="Previous" nextLabel="Next" onNext={jest.fn()}>
          <p>Page</p>
        </Carousel>,
      );
      const previous = screen.getByRole('button', { name: 'Previous' });
      expect(previous).toBeEnabled();
      expect(previous).toHaveAttribute('aria-disabled', 'true');
      expect(screen.getByRole('button', { name: 'Next' })).not.toHaveAttribute(
        'aria-disabled',
      );
    });
  });

  describe('scroll mode', () => {
    it('scrolls the track by one view and tracks its edges', () => {
      stubLayout(900, 300);
      render(
        <Carousel previousLabel="Previous" nextLabel="Next" gap={4}>
          <p>One</p>
          <p>Two</p>
        </Carousel>,
      );
      const track = screen.getByText('One').parentElement as HTMLElement;
      expect(track).toHaveClass(styles.track, styles.scroll, styles.g4);
      expect(track).toHaveAttribute('tabindex', '0');
      const scrollBy = jest.fn();
      track.scrollBy = scrollBy;

      const previous = screen.getByRole('button', { name: 'Previous' });
      const next = screen.getByRole('button', { name: 'Next' });
      // An edge is reached during use: aria-disabled, never native disabled,
      // so the control just pressed keeps focus.
      expect(previous).toBeEnabled();
      expect(previous).toHaveAttribute('aria-disabled', 'true');
      expect(next).not.toHaveAttribute('aria-disabled');

      fireEvent.click(next);
      expect(scrollBy).toHaveBeenCalledWith(
        expect.objectContaining({ left: 300 }),
      );

      act(() => {
        Object.defineProperty(track, 'scrollLeft', {
          configurable: true,
          value: 600,
        });
        track.dispatchEvent(new Event('scroll'));
      });
      expect(previous).not.toHaveAttribute('aria-disabled');
      expect(next).toBeEnabled();
      expect(next).toHaveAttribute('aria-disabled', 'true');

      // The press at the end is refused.
      next.focus();
      scrollBy.mockClear();
      fireEvent.click(next);
      expect(scrollBy).not.toHaveBeenCalled();
      expect(next).toHaveFocus();

      fireEvent.click(previous);
      expect(scrollBy).toHaveBeenLastCalledWith(
        expect.objectContaining({ left: -300 }),
      );
    });

    it('marks both controls unavailable when nothing overflows', () => {
      stubLayout(300, 300);
      render(
        <Carousel previousLabel="Previous" nextLabel="Next">
          <p>Only</p>
        </Carousel>,
      );
      for (const name of ['Previous', 'Next']) {
        expect(screen.getByRole('button', { name })).toHaveAttribute(
          'aria-disabled',
          'true',
        );
      }
    });
  });

  describe('controls outside the track', () => {
    const renderOutside = () =>
      render(
        <Carousel
          previousLabel="Previous"
          nextLabel="Next"
          controls="outside"
          header={<h2>Latest</h2>}
          data-testid="carousel"
        >
          <p>One</p>
        </Carousel>,
      );

    it('puts them in one row with the header, before the track', () => {
      stubLayout(900, 300);
      renderOutside();
      const [bar, track] = Array.from(screen.getByTestId('carousel').children);
      expect(bar).toContainElement(screen.getByRole('heading'));
      expect(bar).toContainElement(
        screen.getByRole('button', { name: 'Previous' }),
      );
      expect(bar).toContainElement(
        screen.getByRole('button', { name: 'Next' }),
      );
      expect(track).toContainElement(screen.getByText('One'));
    });

    it('drops them when every slide fits, and keeps the header', () => {
      stubLayout(300, 300);
      renderOutside();
      expect(screen.queryByRole('button')).toBeNull();
      expect(screen.getByRole('heading')).toBeInTheDocument();
    });

    // The track's own box stays the same size, so no resize reports them.
    it('brings them back when slides that do not fit arrive later', async () => {
      const carousel = (slides: string[]) => (
        <Carousel previousLabel="Previous" nextLabel="Next" controls="outside">
          {slides.map((slide) => (
            <p key={slide}>{slide}</p>
          ))}
        </Carousel>
      );
      stubLayout(300, 300);
      const { rerender } = render(carousel(['One']));
      expect(screen.queryByRole('button')).toBeNull();

      stubLayout(900, 300);
      rerender(carousel(['One', 'Two', 'Three']));

      expect(await screen.findAllByRole('button')).toHaveLength(2);
    });

    it('keeps them in paged mode, where the caller owns the position', () => {
      stubLayout(300, 300);
      render(
        <Carousel
          previousLabel="Previous"
          nextLabel="Next"
          controls="outside"
          onNext={jest.fn()}
        >
          <p>Page</p>
        </Carousel>,
      );
      expect(screen.getAllByRole('button')).toHaveLength(2);
    });
  });

  // Its scroll position and focus live in that node.
  it('keeps the same track when a header arrives or the controls move', () => {
    const props = { previousLabel: 'Previous', nextLabel: 'Next' };
    const { rerender } = render(
      <Carousel {...props}>
        <p>One</p>
      </Carousel>,
    );
    const track = screen.getByText('One').parentElement;
    rerender(
      <Carousel {...props} header={<h2>Latest</h2>}>
        <p>One</p>
      </Carousel>,
    );
    expect(screen.getByText('One').parentElement).toBe(track);
    rerender(
      <Carousel {...props} header={<h2>Latest</h2>} controls="outside">
        <p>One</p>
      </Carousel>,
    );
    expect(screen.getByText('One').parentElement).toBe(track);
  });

  it('gives every slide of a scroll track the width it is told', () => {
    render(
      <Carousel previousLabel="Previous" nextLabel="Next" itemWidth="12rem">
        <p>One</p>
      </Carousel>,
    );
    const track = screen.getByText('One').parentElement;
    expect(track).toHaveClass(styles.sized);
    expect(track).toHaveStyle({ '--ds-carousel-item-width': '12rem' });
  });

  it('forwards a ref, classes and DOM props', () => {
    const ref = createRef<HTMLDivElement>();
    render(
      <Carousel
        ref={ref}
        previousLabel="Previous"
        nextLabel="Next"
        className="extra"
        trackClassName="grid"
        data-testid="carousel"
      >
        <p>Slide</p>
      </Carousel>,
    );
    expect(ref.current).toBe(screen.getByTestId('carousel'));
    expect(ref.current).toHaveClass(styles.carousel, 'extra');
    expect(screen.getByText('Slide').parentElement).toHaveClass('grid');
  });
});
