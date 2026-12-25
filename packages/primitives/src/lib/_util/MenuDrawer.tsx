import { useEffect, useRef, type MouseEvent, type ReactNode } from 'react';
import { Drawer } from '../Drawer/Drawer';
import styles from './MenuDrawer.module.css';

export interface MenuDrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Titles the drawer; the button that opens it carries the same name. */
  label: string;
  closeLabel: string;
  footer?: ReactNode;
  children: ReactNode;
}

/** lg, where the bars' stylesheets hide the button that opens the menu. */
const WIDE = '(min-width: 64rem)';

/** A plain click on a link: a modified one opens a tab and leaves this page. */
const followsLink = (event: MouseEvent): boolean =>
  !(event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) &&
  event.target instanceof Element &&
  event.target.closest('a[href]') !== null;

/**
 * The drawer behind a navigation bar's menu button (SiteHeader, SectionNav).
 * It closes when a link in it is followed, and when the screen grows to lg:
 * the bar then hides the button, so an open drawer would have nothing to
 * return to.
 */
export function MenuDrawer({
  open,
  onOpenChange,
  label,
  closeLabel,
  footer,
  children,
}: MenuDrawerProps) {
  const onOpenChangeRef = useRef(onOpenChange);
  useEffect(() => {
    onOpenChangeRef.current = onOpenChange;
  });

  useEffect(() => {
    if (!open || typeof window.matchMedia !== 'function') return;
    const wide = window.matchMedia(WIDE);
    const closeWhenWide = () => {
      if (wide.matches) onOpenChangeRef.current(false);
    };
    wide.addEventListener('change', closeWhenWide);
    return () => wide.removeEventListener('change', closeWhenWide);
  }, [open]);

  return (
    <Drawer
      open={open}
      onClose={() => onOpenChange(false)}
      title={label}
      closeLabel={closeLabel}
      footer={footer}
      className={styles.menu}
      onClick={(event) => {
        if (followsLink(event)) onOpenChange(false);
      }}
    >
      {children}
    </Drawer>
  );
}
