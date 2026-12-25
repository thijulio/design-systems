import {
  forwardRef,
  useCallback,
  useEffect,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { Icon } from '../Icon/Icon';
import { IconButton } from '../IconButton/IconButton';
import { prefersReducedMotion } from '../_util/reducedMotion';
import { gapClass, type Space } from '../_util/space';
import { cx, type StyleWithVars } from '../_util/style';
import styles from './Carousel.module.css';

export interface CarouselProps extends Omit<
  HTMLAttributes<HTMLDivElement>,
  'children'
> {
  /** The track content: slides in scroll mode, any block when paged. */
  children: ReactNode;
  /** Accessible name of the icon-only previous control. Required. */
  previousLabel: string;
  /** Accessible name of the icon-only next control. Required. */
  nextLabel: string;
  /**
   * Paged mode. With `onPrevious` or `onNext` the controls call them and the
   * caller swaps the track content; without either, the track scrolls
   * horizontally and the controls scroll it by one view.
   */
  onPrevious?: () => void;
  onNext?: () => void;
  /**
   * Natively disables the previous control. At the start of a scroll track,
   * or in paged mode without `onPrevious`, it is `aria-disabled` instead:
   * it stays focusable and refuses the press, so a keyboard user's focus is
   * not dropped when the edge is reached.
   */
  previousDisabled?: boolean;
  /** Natively disables the next control; at the end, as for previous. */
  nextDisabled?: boolean;
  /** `data-testid` for the previous control. */
  previousTestId?: string;
  /** `data-testid` for the next control. */
  nextTestId?: string;
  /** Gap between slides in scroll mode. Default 3. */
  gap?: Space;
  /**
   * Width of every slide of a scroll track, any CSS width. A share of the
   * track such as `min(74%, 18rem)` leaves part of the next slide in sight.
   * Unset, each slide keeps its own.
   */
  itemWidth?: string;
  /**
   * `overlay` (default): small controls over the sides of the track.
   * `outside`: larger ones in a row above it, clear of the slides, gone while
   * every slide fits.
   */
  controls?: 'overlay' | 'outside';
  /** Above the track, e.g. a heading; in the row of the `outside` controls. */
  header?: ReactNode;
  /** Extra class on the track. */
  trackClassName?: string;
}

interface Edges {
  atStart: boolean;
  atEnd: boolean;
}

/**
 * Carousel — a track with previous and next controls, over its sides or in a
 * row above it. It scrolls by one view, or pages when the caller owns the position.
 */
export const Carousel = forwardRef<HTMLDivElement, CarouselProps>(
  function Carousel(
    {
      children,
      previousLabel,
      nextLabel,
      onPrevious,
      onNext,
      previousDisabled = false,
      nextDisabled = false,
      previousTestId,
      nextTestId,
      gap = 3,
      itemWidth,
      controls = 'overlay',
      header,
      trackClassName,
      className,
      ...props
    },
    ref,
  ) {
    const paged = onPrevious !== undefined || onNext !== undefined;
    const trackRef = useRef<HTMLDivElement>(null);
    const [edges, setEdges] = useState<Edges>({
      atStart: true,
      atEnd: false,
    });

    const measure = useCallback(() => {
      const track = trackRef.current;
      if (!track) return;
      const max = track.scrollWidth - track.clientWidth;
      // RTL tracks report a negative scrollLeft.
      const offset = Math.abs(track.scrollLeft);
      const next = { atStart: offset <= 1, atEnd: offset >= max - 1 };
      setEdges((prev) =>
        prev.atStart === next.atStart && prev.atEnd === next.atEnd
          ? prev
          : next,
      );
    }, []);

    useEffect(() => {
      const track = trackRef.current;
      if (paged || !track) return undefined;
      const sizes =
        typeof ResizeObserver === 'undefined'
          ? undefined
          : new ResizeObserver(measure);
      // Slides that arrive late, or grow as their image loads, change what
      // there is to scroll but not the track's own size.
      const watchSlides = () => {
        sizes?.disconnect();
        sizes?.observe(track);
        for (const slide of Array.from(track.children)) sizes?.observe(slide);
        measure();
      };
      watchSlides();
      const slides = new MutationObserver(watchSlides);
      slides.observe(track, { childList: true });
      track.addEventListener('scroll', measure, { passive: true });
      return () => {
        track.removeEventListener('scroll', measure);
        slides.disconnect();
        sizes?.disconnect();
      };
    }, [paged, measure]);

    const scrollByView = (direction: 1 | -1) => {
      const track = trackRef.current;
      if (!track) return;
      const rtl = getComputedStyle(track).direction === 'rtl';
      const left = direction * track.clientWidth * (rtl ? -1 : 1);
      if (typeof track.scrollBy === 'function') {
        const behavior = prefersReducedMotion() ? 'auto' : 'smooth';
        track.scrollBy({ left, behavior });
      } else {
        track.scrollLeft += left;
      }
    };

    const handlePrevious = paged ? onPrevious : () => scrollByView(-1);
    const handleNext = paged ? onNext : () => scrollByView(1);
    // Reached during use, so never native `disabled`: that would blur the
    // control just pressed. Caller-set `*Disabled` stays native.
    const previousUnavailable = !handlePrevious || (!paged && edges.atStart);
    const nextUnavailable = !handleNext || (!paged && edges.atEnd);

    const outside = controls === 'outside';
    const size = outside ? 'lg' : 'sm';
    const iconSize = outside ? 20 : 16;
    const everythingFits = !paged && edges.atStart && edges.atEnd;
    const hasHeader = header !== undefined && header !== null;
    const trackStyle: StyleWithVars | undefined =
      !paged && itemWidth
        ? { '--ds-carousel-item-width': itemWidth }
        : undefined;

    const buttons = (
      <>
        <IconButton
          label={previousLabel}
          icon={<Icon name="chevron-left" size={iconSize} />}
          variant="secondary"
          size={size}
          className={outside ? undefined : cx(styles.control, styles.previous)}
          onClick={previousUnavailable ? undefined : handlePrevious}
          disabled={previousDisabled}
          aria-disabled={
            !previousDisabled && previousUnavailable ? true : undefined
          }
          data-testid={previousTestId}
        />
        <IconButton
          label={nextLabel}
          icon={<Icon name="chevron-right" size={iconSize} />}
          variant="secondary"
          size={size}
          className={outside ? undefined : cx(styles.control, styles.next)}
          onClick={nextUnavailable ? undefined : handleNext}
          disabled={nextDisabled}
          aria-disabled={!nextDisabled && nextUnavailable ? true : undefined}
          data-testid={nextTestId}
        />
      </>
    );

    const trackElement = (
      <div
        ref={trackRef}
        // A scrolling track takes focus so the keyboard can scroll it.
        tabIndex={paged ? undefined : 0}
        className={cx(
          styles.track,
          !paged && styles.scroll,
          !paged && gapClass(styles, gap),
          trackStyle && styles.sized,
          trackClassName,
        )}
        style={trackStyle}
      >
        {children}
      </div>
    );

    if (outside) {
      return (
        <div
          ref={ref}
          {...props}
          className={cx(styles.carousel, styles.outside, className)}
        >
          {(hasHeader || !everythingFits) && (
            <div className={styles.bar}>
              {hasHeader && <div className={styles.header}>{header}</div>}
              {!everythingFits && (
                <div className={styles.controls}>{buttons}</div>
              )}
            </div>
          )}
          {trackElement}
        </div>
      );
    }

    return (
      <div ref={ref} {...props} className={cx(styles.carousel, className)}>
        {hasHeader ? (
          <>
            {header}
            {/* The controls centre on the track, not on the header too. */}
            <div className={styles.stage}>
              {buttons}
              {trackElement}
            </div>
          </>
        ) : (
          <>
            {buttons}
            {trackElement}
          </>
        )}
      </div>
    );
  },
);
Carousel.displayName = 'Carousel';
