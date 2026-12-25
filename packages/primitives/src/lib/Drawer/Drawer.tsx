import { forwardRef } from 'react';
import { cx } from '../_util/style';
import { Dialog, type DialogProps } from '../Dialog/Dialog';
import styles from './Drawer.module.css';

/** The inline edge the panel is attached to; it follows the text direction. */
export type DrawerSide = 'start' | 'end';

export interface DrawerProps extends Omit<DialogProps, 'size'> {
  side?: DrawerSide;
  /** Close on a press outside the panel. Default true. */
  closeOnOverlayClick?: boolean;
}

const SIDE_CLASS: Record<DrawerSide, string> = {
  start: styles.start,
  end: styles.end,
};

/**
 * Drawer — a `Dialog` drawn as a full-height panel on one edge of the screen:
 * the whole width on a phone, a column from sm. Focus, Escape, scroll lock,
 * theme and the always-present close control are the Dialog's.
 */
export const Drawer = forwardRef<HTMLDivElement, DrawerProps>(function Drawer(
  { side = 'end', closeOnOverlayClick = true, className, ...props },
  ref,
) {
  return (
    <Dialog
      ref={ref}
      {...props}
      closeOnOverlayClick={closeOnOverlayClick}
      className={cx(styles.drawer, SIDE_CLASS[side], className)}
    />
  );
});
Drawer.displayName = 'Drawer';
