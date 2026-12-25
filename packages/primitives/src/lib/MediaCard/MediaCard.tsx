import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';
import { Skeleton } from '../Skeleton/Skeleton';
import { cx, type StyleWithVars } from '../_util/style';
import styles from './MediaCard.module.css';

/** Width over height of the image frame. */
export type MediaCardRatio = '6/5' | '1/1' | '4/3';
export type MediaCardHeadingLevel = 2 | 3 | 4 | 5 | 6;

export interface MediaCardProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'title'
> {
  /** The image or video, with its own `alt` and focal point (`object-position`). */
  media: ReactNode;
  /** Shape of the frame, held while the image loads. Default `6/5`. */
  mediaRatio?: MediaCardRatio;
  /** Short text over the start corner of the image, e.g. a state. */
  badge?: ReactNode;
  /** One control over the end corner of the image. It stays outside the link. */
  action?: ReactNode;
  /** Put the link here: it covers the whole card. */
  title: ReactNode;
  /** Outline level of the title. Default 3. */
  headingLevel?: MediaCardHeadingLevel;
  /** Soft line under the title. */
  description?: ReactNode;
  /** The rest of the text. It lies under the link: controls go in `footer`. */
  children?: ReactNode;
  /**
   * Last row, at the bottom of the card, its ends pushed apart. Controls in it
   * stay outside the link.
   */
  footer?: ReactNode;
  /**
   * A CSS colour to tint the card with, e.g. one taken from the image. At most
   * 12% of it is mixed in, so the title and description keep their contrast
   * under any colour; check a brand-coloured link in `footer` against a dark
   * one. Neutral without it.
   */
  tint?: string;
  /** Lift on hover, for a card with a link in its title. */
  interactive?: boolean;
}

function hasContent(node: ReactNode): boolean {
  return node !== undefined && node !== null && node !== false && node !== '';
}

const ratioStyle = (ratio: MediaCardRatio): StyleWithVars => ({
  '--ds-media-card-ratio': ratio,
});

/**
 * MediaCard — a card led by an image in a frame, on a paper tinted by it. Its
 * parts respond to the card's own width, and so can a caller's: the card is a
 * size container named `ds-media-card`. Being one, it takes its width from its
 * parent (a grid cell, a sized slide), never from its content.
 */
export const MediaCard = forwardRef<HTMLElement, MediaCardProps>(
  function MediaCard(
    {
      media,
      mediaRatio = '6/5',
      badge,
      action,
      title,
      headingLevel = 3,
      description,
      children,
      footer,
      tint,
      interactive = false,
      className,
      style,
      ...props
    },
    ref,
  ) {
    const Title = `h${headingLevel}` as const;
    const cardStyle: StyleWithVars = { ...style };
    if (tint) cardStyle['--ds-media-card-tint'] = tint;
    return (
      <article
        ref={ref}
        {...props}
        style={cardStyle}
        className={cx(
          styles.card,
          interactive && styles.interactive,
          className,
        )}
      >
        <div className={styles.media} style={ratioStyle(mediaRatio)}>
          {media}
        </div>
        <div className={styles.body}>
          <Title className={styles.title}>{title}</Title>
          {hasContent(description) && (
            <div className={styles.description}>{description}</div>
          )}
          {children}
          {hasContent(footer) && <div className={styles.footer}>{footer}</div>}
        </div>
        {/* After the text, so the card is named before its corners are read. */}
        {hasContent(badge) && <div className={styles.badge}>{badge}</div>}
        {hasContent(action) && <div className={styles.action}>{action}</div>}
      </article>
    );
  },
);
MediaCard.displayName = 'MediaCard';

export interface MediaCardSkeletonProps extends HTMLAttributes<HTMLDivElement> {
  /** The same as the cards it stands for, so nothing moves. Default `6/5`. */
  mediaRatio?: MediaCardRatio;
}

/**
 * MediaCardSkeleton — the shape of a MediaCard while it loads. It is hidden
 * from assistive technology: announce the loading once, next to the list.
 */
export const MediaCardSkeleton = forwardRef<
  HTMLDivElement,
  MediaCardSkeletonProps
>(function MediaCardSkeleton({ mediaRatio = '6/5', className, ...props }, ref) {
  return (
    <div
      ref={ref}
      aria-hidden="true"
      {...props}
      className={cx(styles.card, className)}
    >
      <div className={styles.media} style={ratioStyle(mediaRatio)}>
        <Skeleton height="100%" />
      </div>
      <div className={cx(styles.body, styles.lines)}>
        <Skeleton width="45%" height="1.25rem" />
        <Skeleton width="80%" />
        <Skeleton width="60%" />
      </div>
    </div>
  );
});
MediaCardSkeleton.displayName = 'MediaCardSkeleton';
