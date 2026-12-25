import { forwardRef } from 'react';
import { BreedArt, type BreedArtProps } from './createBreedIcon';
import { breeds, type BreedName } from './registry';

export interface BreedIconProps extends BreedArtProps {
  /** Breed from the registry. */
  breed: BreedName;
}

/**
 * BreedIcon — a breed picked by name at run time. It bundles every breed; when
 * the breed is known up front, import its own icon (`BeagleIcon`) instead.
 */
export const BreedIcon = forwardRef<SVGSVGElement, BreedIconProps>(
  function BreedIcon({ breed, ...props }, ref) {
    return <BreedArt ref={ref} {...props} definition={breeds[breed]} />;
  },
);
BreedIcon.displayName = 'BreedIcon';
