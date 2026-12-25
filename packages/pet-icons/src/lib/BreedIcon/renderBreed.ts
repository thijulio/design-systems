import { createPen, type BreedVariant } from '../_art/pen';
import type { BreedDefinition } from './defineBreed';

interface RenderBreedOptions {
  coat?: string;
  variant: BreedVariant;
  backdrop: boolean;
  strokeWidth: number;
  /** Document-unique prefix for mask and clip ids. */
  id: string;
}

/** The markup inside a breed's svg. */
export function renderBreed(
  breed: BreedDefinition,
  { coat, variant, backdrop, strokeWidth, id }: RenderBreedOptions,
): string {
  const { coats } = breed;
  const colors =
    coat !== undefined && Object.hasOwn(coats, coat)
      ? coats[coat]
      : Object.values(coats)[0];
  const { body, head } = breed.draw(
    createPen(variant, strokeWidth, id),
    colors,
  );

  // The frame rounds the bottom corners the body runs into.
  const art =
    `<clipPath id="${id}-frame"><path d="M0 0h96v62h-6c0 17-11 28-28 28H34C17 90 6 79 6 62H0Z"/></clipPath>` +
    `<g clip-path="url(#${id}-frame)"><g data-part="body">${body}</g><g data-part="head">${head}</g></g>`;

  if (variant === 'color') {
    const tile = backdrop
      ? `<rect x="6" y="14" width="84" height="76" rx="28" fill="${breed.backdrop}"/>`
      : '';
    return tile + art;
  }
  return (
    `<mask id="${id}-ink" maskUnits="userSpaceOnUse" x="-4" y="-4" width="104" height="104">${art}</mask>` +
    `<path d="M-4-4h104v104H-4Z" fill="currentColor" mask="url(#${id}-ink)"/>`
  );
}
