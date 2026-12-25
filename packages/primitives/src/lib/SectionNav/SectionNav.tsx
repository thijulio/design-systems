import {
  forwardRef,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from 'react';
import { Button } from '../Button/Button';
import { Container } from '../Container/Container';
import { Icon } from '../Icon/Icon';
import { MenuDrawer } from '../_util/MenuDrawer';
import { prefersReducedMotion } from '../_util/reducedMotion';
import { composeRefs } from '../_util/refs';
import { cx, type StyleWithVars } from '../_util/style';
import styles from './SectionNav.module.css';

/** The menu props come together: a menu needs its state and its names. */
type SectionNavMenuProps =
  | {
      /** Content of the menu drawer, opened by a button below lg. */
      menu: ReactNode;
      /** Pinned under the scrolling menu. */
      menuFooter?: ReactNode;
      /** Whether the menu drawer is shown (controlled). */
      menuOpen: boolean;
      /**
       * Called by the menu button, the close control, Escape, a press outside
       * the drawer, a link followed in it, and when the screen grows to lg.
       */
      onMenuOpenChange: (open: boolean) => void;
      /** Names the menu button and titles the drawer. Required: no default copy. */
      menuLabel: string;
      /** Short visible text of the button; start `menuLabel` with it. */
      menuText?: string;
      /** Accessible name of the drawer's close control. Required: no default copy. */
      closeMenuLabel: string;
    }
  | {
      menu?: undefined;
      menuFooter?: undefined;
      menuOpen?: undefined;
      onMenuOpenChange?: undefined;
      menuLabel?: undefined;
      menuText?: undefined;
      closeMenuLabel?: undefined;
    };

export type SectionNavProps = Omit<HTMLAttributes<HTMLElement>, 'children'> &
  SectionNavMenuProps & {
    /** Names the landmark. Required: the page has a main navigation too. */
    'aria-label': string;
    /** `NavItem`s, each a link to its own address. The current one scrolls into view. */
    children?: ReactNode;
    /**
     * Whose sections these are, e.g. a name linking to the first one. From lg
     * it shows once the bar is stuck to the top; without items, always.
     */
    identity?: ReactNode;
    /** Pinned at the end from lg; below it, the last thing in the scrolling row. */
    action?: ReactNode;
  };

interface Box {
  x: number;
  width: number;
}

function hasContent(node: ReactNode): boolean {
  return (
    node !== undefined &&
    node !== null &&
    node !== false &&
    !(Array.isArray(node) && node.length === 0)
  );
}

/** Where the current item sits in the track, kept up to date; null without one. */
function useCurrentItem(active: boolean) {
  const trackRef = useRef<HTMLDivElement>(null);
  const shown = useRef<Element | null>(null);
  const [box, setBox] = useState<Box | null>(null);

  const measure = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const item = track.querySelector<HTMLElement>('[aria-current="page"]');
    const next = item && { x: item.offsetLeft, width: item.offsetWidth };
    setBox((prev) =>
      prev?.x === next?.x && prev?.width === next?.width ? prev : next,
    );
    if (!item || !next || item === shown.current) return;
    // The first one is placed, the later ones slide.
    const smooth = shown.current !== null && !prefersReducedMotion();
    shown.current = item;
    const left = next.x - (track.clientWidth - next.width) / 2;
    if (smooth && typeof track.scrollTo === 'function') {
      track.scrollTo({ left, behavior: 'smooth' });
    } else {
      track.scrollLeft = left;
    }
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!active || !track) return;
    measure();
    // A router link sets `aria-current` in its own render, without this one.
    const changes = new MutationObserver(measure);
    changes.observe(track, {
      attributes: true,
      attributeFilter: ['aria-current'],
      childList: true,
      characterData: true,
      subtree: true,
    });
    // Fonts, translations and zoom move the items.
    const sizes =
      typeof ResizeObserver === 'undefined'
        ? undefined
        : new ResizeObserver(measure);
    sizes?.observe(track);
    if (track.firstElementChild) sizes?.observe(track.firstElementChild);
    return () => {
      changes.disconnect();
      sizes?.disconnect();
    };
  }, [active, measure]);

  return { trackRef, box };
}

/** Whether a `position: sticky` bar is held at the top of the screen. */
function useStuck(active: boolean) {
  const barRef = useRef<HTMLElement>(null);
  const [stuck, setStuck] = useState(false);
  useEffect(() => {
    const bar = barRef.current;
    if (!active || !bar || typeof IntersectionObserver === 'undefined') return;
    // One pixel is cut from the top of the screen, so a held bar is never
    // whole. Neither is one that crosses the bottom edge, hence the position.
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[entries.length - 1];
        setStuck(
          entry.intersectionRatio < 1 && entry.boundingClientRect.top <= 0,
        );
      },
      { rootMargin: '-1px 0px 0px 0px', threshold: [0, 1] },
    );
    observer.observe(bar);
    return () => observer.disconnect();
  }, [active]);
  return { barRef, stuck };
}

/**
 * SectionNav — the bar of a page made of several addresses (a profile, a
 * product, a guide): it sticks to the top, scrolls sideways and marks the
 * item with `aria-current="page"`. Its items are links, so each section can
 * be shared; for panels that swap inside one address, use tabs instead.
 *
 * Its colours are `--ds-section-nav-bg`, `-fg` (current item) and `-fg-soft`
 * (the others); a class on the bar can set them per section.
 */
export const SectionNav = forwardRef<HTMLElement, SectionNavProps>(
  function SectionNav(
    {
      children,
      identity,
      action,
      menu,
      menuFooter,
      menuOpen = false,
      onMenuOpenChange,
      menuLabel = '',
      menuText,
      closeMenuLabel = '',
      className,
      ...props
    },
    ref,
  ) {
    const hasItems = hasContent(children);
    const hasMenu = hasContent(menu);
    const { trackRef, box } = useCurrentItem(hasItems);
    const { barRef, stuck } = useStuck(hasContent(identity) && hasItems);
    const setRefs = useMemo(() => composeRefs(barRef, ref), [barRef, ref]);
    const indicatorStyle: StyleWithVars | undefined = box
      ? {
          '--ds-section-nav-x': `${box.x}px`,
          '--ds-section-nav-width': `${box.width}px`,
        }
      : undefined;

    return (
      <>
        <nav ref={setRefs} {...props} className={cx(styles.root, className)}>
          <Container className={styles.row}>
            {hasContent(identity) && (
              <div
                className={cx(
                  styles.identity,
                  !hasItems && styles.identityAlone,
                  (stuck || !hasItems) && styles.identityShown,
                )}
              >
                {identity}
              </div>
            )}
            <div
              ref={trackRef}
              className={cx(styles.track, box && styles.measured)}
            >
              {box && (
                <span
                  aria-hidden="true"
                  className={styles.indicator}
                  style={indicatorStyle}
                />
              )}
              {hasItems && (
                <ul role="list" className={styles.list}>
                  {children}
                </ul>
              )}
              {hasContent(action) && (
                <div className={styles.action}>{action}</div>
              )}
            </div>
            {hasMenu && (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                aria-label={menuLabel}
                aria-haspopup="dialog"
                aria-expanded={menuOpen}
                className={styles.menuButton}
                onClick={() => onMenuOpenChange?.(true)}
              >
                {menuText}
                <Icon name="chevron-down" size={16} />
              </Button>
            )}
          </Container>
        </nav>
        {hasMenu && (
          <MenuDrawer
            open={menuOpen}
            onOpenChange={(open) => onMenuOpenChange?.(open)}
            label={menuLabel}
            closeLabel={closeMenuLabel}
            footer={menuFooter}
          >
            {menu}
          </MenuDrawer>
        )}
      </>
    );
  },
);
SectionNav.displayName = 'SectionNav';
