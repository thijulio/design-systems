import { forwardRef, type SVGAttributes } from 'react';
import styles from './Icon.module.css';

/** Props every icon in the package accepts, on top of the native svg ones. */
export interface SvgIconProps extends Omit<
  SVGAttributes<SVGSVGElement>,
  'children' | 'dangerouslySetInnerHTML' | 'name' | 'strokeWidth'
> {
  /** Rendered width and height in px. */
  size?: number;
  /** Accessible name. Without it the icon is decorative (`aria-hidden`). */
  label?: string;
}

interface SvgIconRootProps extends SvgIconProps {
  icon: string;
  size: number;
  strokeWidth?: number;
  /** Trusted markup: only ever built from this package's own art. */
  markup: string;
}

/** The svg root both icon families share. */
export const SvgIcon = forwardRef<SVGSVGElement, SvgIconRootProps>(
  function SvgIcon({ icon, size, label, markup, className, ...props }, ref) {
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        focusable="false"
        role={label ? 'img' : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        data-icon={icon}
        {...props}
        className={[styles.icon, className].filter(Boolean).join(' ')}
        dangerouslySetInnerHTML={{ __html: markup }}
      />
    );
  },
);
SvgIcon.displayName = 'SvgIcon';
