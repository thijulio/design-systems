import { forwardRef, useEffect, useState, type MouseEvent } from 'react';
import { cx } from '../_util/style';
import { Icon } from '../Icon/Icon';
import { IconButton, type IconButtonProps } from '../IconButton/IconButton';
import styles from './BackToTop.module.css';

/** Viewport heights the reader goes down before the button shows. */
const DEFAULT_SCREENS = 2;

export interface BackToTopProps extends Omit<
  IconButtonProps,
  'icon' | 'size' | 'variant' | 'isLoading'
> {
  /** Accessible name (`aria-label`). Required: there is no default copy. */
  label: string;
  /**
   * `id` of the element that takes focus, usually the main landmark: the button
   * goes away at the top, and focus must not go with it.
   */
  focusTargetId: string;
  /**
   * Viewport heights to scroll before the button shows. It hides again at half
   * of that, so it does not flicker around the limit.
   */
  screens?: number;
}

function reducedMotion(): boolean {
  return (
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * BackToTop — a round button that floats at the bottom centre of a long page.
 * Mount it once, after the page: it follows the scroll of the window, and
 * renders nothing on the server, on a short page or near the top.
 *
 * Activating it moves focus to `focusTargetId` and scrolls the window to the
 * top, at once for a reader who asks for less motion. A target that is not
 * focusable, such as `<main>`, gets `tabindex="-1"`; give it one yourself to
 * skip that write. A handler that calls `preventDefault()` opts out.
 *
 * It stays under dialogs and toasts and is not printed. A page with its own bar
 * at the bottom sets `--ds-back-to-top-offset` to the height of that bar.
 */
export const BackToTop = forwardRef<HTMLButtonElement, BackToTopProps>(
  function BackToTop(
    { focusTargetId, screens = DEFAULT_SCREENS, onClick, className, ...props },
    ref,
  ) {
    const [isShown, setIsShown] = useState(false);

    useEffect(() => {
      const update = () =>
        setIsShown((wasShown) => {
          const limit = wasShown ? screens / 2 : screens;
          return window.scrollY >= window.innerHeight * limit;
        });
      update();
      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update);
      return () => {
        window.removeEventListener('scroll', update);
        window.removeEventListener('resize', update);
      };
    }, [screens]);

    const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
      onClick?.(event);
      if (event.defaultPrevented) return;
      const target = document.getElementById(focusTargetId);
      if (target) {
        if (target.tabIndex < 0 && !target.hasAttribute('tabindex')) {
          target.setAttribute('tabindex', '-1');
        }
        // The scroll below is the only one: focus must not jump ahead of it.
        target.focus({ preventScroll: true });
      }
      window.scrollTo({
        top: 0,
        behavior: reducedMotion() ? 'instant' : 'smooth',
      });
    };

    if (!isShown) return null;

    return (
      <IconButton
        ref={ref}
        {...props}
        icon={<Icon name="arrow-up" />}
        size="lg"
        variant="secondary"
        onClick={handleClick}
        className={cx(styles.backToTop, className)}
      />
    );
  },
);
BackToTop.displayName = 'BackToTop';
