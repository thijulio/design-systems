import { forwardRef, useMemo } from 'react';
import type { BreedVariant } from '../_art/pen';
import { SvgIcon, type SvgIconProps } from '../_util/SvgIcon';
import { useSvgId } from '../_util/useSvgId';
import type { BreedDefinition } from './defineBreed';
import { renderBreed } from './renderBreed';

export interface BreedArtProps<
  Coat extends string = string,
> extends SvgIconProps {
  /** Fur colouring. Defaults to the breed's first coat, also when unknown. */
  coat?: Coat;
  /**
   * `color` is the full illustration; `tone` (shaded) and `line` (outlined)
   * are drawn in currentColor.
   */
  variant?: BreedVariant;
  /** Draws the pastel tile behind the animal (`color` only). */
  backdrop?: boolean;
  /**
   * Outline width of the `line` variant in viewBox units (0–96). Defaults to
   * one that reads at `size`.
   */
  strokeWidth?: number;
}

/** Small icons need a proportionally heavier outline. */
const outlineFor = (size: number): number => {
  if (size <= 32) return 4;
  if (size <= 48) return 3;
  return size <= 64 ? 2.7 : 2.2;
};

/** Renders any breed definition. Internal: consumers use the named icons. */
export const BreedArt = forwardRef<
  SVGSVGElement,
  BreedArtProps & { definition: BreedDefinition }
>(function BreedArt(
  {
    definition,
    coat,
    variant = 'color',
    backdrop = true,
    size = 48,
    strokeWidth = outlineFor(size),
    ...props
  },
  ref,
) {
  const id = useSvgId();
  const markup = useMemo(
    () => renderBreed(definition, { coat, variant, backdrop, strokeWidth, id }),
    [definition, coat, variant, backdrop, strokeWidth, id],
  );
  return (
    <SvgIcon
      ref={ref}
      viewBox="0 0 96 96"
      {...props}
      icon={definition.name}
      size={size}
      markup={markup}
    />
  );
});
BreedArt.displayName = 'BreedArt';

/** Turns a breed definition into its icon component. */
export function createBreedIcon<Coat extends string>(
  definition: BreedDefinition<string, Coat>,
  displayName: string,
) {
  const Icon = forwardRef<SVGSVGElement, BreedArtProps<Coat>>(
    function Icon(props, ref) {
      return <BreedArt ref={ref} {...props} definition={definition} />;
    },
  );
  Icon.displayName = displayName;
  return Icon;
}
