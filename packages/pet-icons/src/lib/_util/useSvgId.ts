import { useId } from 'react';

/**
 * A document-unique prefix for the masks and clip paths of one icon, stable
 * between server and client. `useId` may contain characters (`:`, `«`) that
 * are unsafe inside `url(#…)`, so they are dropped.
 */
export function useSvgId(): string {
  return `pet-icon-${useId().replace(/[^\w-]/g, '')}`;
}
