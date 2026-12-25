import type { Pen } from '../_art/pen';

export type Species = 'cat' | 'dog';

/** One breed: its coats and how to draw it on a 96-unit grid. */
export interface BreedDefinition<
  Name extends string = string,
  Coat extends string = string,
> {
  name: Name;
  species: Species;
  /** Tile behind the animal in the `color` variant. */
  backdrop: string;
  /** Fur colours per coat, in the order `draw` expects. The first coat is the default. */
  coats: Readonly<Record<Coat, readonly string[]>>;
  draw(pen: Pen, colors: readonly string[]): { body: string; head: string };
}

/** Types a breed from its own literal: coat names stay known to consumers. */
export const defineBreed = <Name extends string, Coat extends string>(
  breed: BreedDefinition<Name, Coat>,
): BreedDefinition<Name, Coat> => breed;
