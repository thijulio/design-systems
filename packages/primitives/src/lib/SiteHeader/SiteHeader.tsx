import {
  forwardRef,
  useEffect,
  useRef,
  type HTMLAttributes,
  type MouseEvent,
  type ReactNode,
} from 'react';
import { cx } from '../_util/style';
import { Container } from '../Container/Container';
import { Drawer } from '../Drawer/Drawer';
import { Icon } from '../Icon/Icon';
import { IconButton } from '../IconButton/IconButton';
import styles from './SiteHeader.module.css';

export interface SiteHeaderProps extends Omit<
  HTMLAttributes<HTMLElement>,
  'children'
> {
  /** The brand, already a link: the header knows no router. */
  logo: ReactNode;
  /** Shown in the bar from lg, usually a `NavList`. Below lg, `menu` replaces it. */
  navigation: ReactNode;
  /** End of the bar at every width (e.g. a sign-in link). */
  actions?: ReactNode;
  /** Content of the menu drawer, opened by a button below lg. */
  menu: ReactNode;
  /** Pinned under the scrolling menu (e.g. account controls). */
  menuFooter?: ReactNode;
  /** Whether the menu drawer is shown (controlled). */
  menuOpen: boolean;
  /**
   * Called by the menu button, the close control, Escape, a link followed
   * inside the drawer, and when the screen grows to lg.
   */
  onMenuOpenChange: (open: boolean) => void;
  /** Names the menu button and titles the drawer. Required: no default copy. */
  menuLabel: string;
  /** Accessible name of the drawer's close control. Required: no default copy. */
  closeMenuLabel: string;
  /** Keep the bar at the top of the screen while the page scrolls. */
  sticky?: boolean;
}

/** lg, where the stylesheet swaps the menu button for `navigation`. */
const WIDE = '(min-width: 64rem)';

/** A plain click on a link: a modified one opens a tab and leaves this page. */
const followsLink = (event: MouseEvent): boolean =>
  !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) &&
  event.target instanceof Element &&
  event.target.closest('a[href]') !== null;

/**
 * SiteHeader — the `banner` of a site: brand, navigation and actions in one
 * bar, with the navigation moved into a `Drawer` below lg. Put a `SkipLink`
 * before it. Give `navigation` and `menu` the same destinations.
 */
export const SiteHeader = forwardRef<HTMLElement, SiteHeaderProps>(
  function SiteHeader(
    {
      logo,
      navigation,
      actions,
      menu,
      menuFooter,
      menuOpen,
      onMenuOpenChange,
      menuLabel,
      closeMenuLabel,
      sticky = false,
      className,
      ...props
    },
    ref,
  ) {
    const onMenuOpenChangeRef = useRef(onMenuOpenChange);
    useEffect(() => {
      onMenuOpenChangeRef.current = onMenuOpenChange;
    });

    // Grown to lg (a rotated tablet), the bar shows the navigation and hides
    // the menu button, so an open drawer would have nothing to return to.
    useEffect(() => {
      if (!menuOpen || typeof window.matchMedia !== 'function') return;
      const wide = window.matchMedia(WIDE);
      const closeWhenWide = () => {
        if (wide.matches) onMenuOpenChangeRef.current(false);
      };
      wide.addEventListener('change', closeWhenWide);
      return () => wide.removeEventListener('change', closeWhenWide);
    }, [menuOpen]);

    return (
      <>
        <header
          ref={ref}
          {...props}
          className={cx(styles.header, sticky && styles.sticky, className)}
        >
          <Container className={styles.row}>
            {logo}
            <div className={styles.navigation}>{navigation}</div>
            <div className={styles.actions}>
              {actions}
              <IconButton
                label={menuLabel}
                icon={<Icon name="menu" />}
                size="lg"
                aria-haspopup="dialog"
                aria-expanded={menuOpen}
                className={styles.menuButton}
                onClick={() => onMenuOpenChange(true)}
              />
            </div>
          </Container>
        </header>
        <Drawer
          open={menuOpen}
          onClose={() => onMenuOpenChange(false)}
          title={menuLabel}
          closeLabel={closeMenuLabel}
          footer={menuFooter}
          onClick={(event) => {
            if (followsLink(event)) onMenuOpenChange(false);
          }}
        >
          {menu}
        </Drawer>
      </>
    );
  },
);
SiteHeader.displayName = 'SiteHeader';
