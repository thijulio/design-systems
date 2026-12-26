# @thijulio/pet-icons

Cat and dog icons for React: 91 breeds with their coats, and 39 generic pet
glyphs. Brand-agnostic like `@thijulio/primitives`, but pet-specific, so it is
its own package.

```tsx
import '@thijulio/pet-icons/styles.css';
import { GoldenRetrieverIcon, PawIcon } from '@thijulio/pet-icons';

<GoldenRetrieverIcon coat="cream" size={96} label="Golden retriever" />
<PawIcon variant="duotone" />
```

![Breeds in color, line and tone, and the duotone glyphs](./preview.png)

## Two families

| Family | Grid | `variant`                            | Default size |
| ------ | ---- | ------------------------------------ | ------------ |
| Breeds | 96   | `color` (default), `tone`, `line`    | 48           |
| Glyphs | 24   | `line` (default), `duotone`, `solid` | 20           |

- Every icon has its own component (`BeagleIcon`, `VaccineIcon`), typed with its
  own coats. Importing one drops the rest from the bundle.
- `BreedIcon breed="beagle"` and `GlyphIcon name="vaccine"` pick by name at run
  time, for icons that come from data. Each bundles its whole family. Check a
  value you do not control against `BREED_NAMES` / `GLYPH_NAMES` first; an
  unknown `coat` falls back to the breed's first one.
- `breeds[name]` gives a breed's `species` and `coats`, for pickers.
- Without `label` an icon is decorative (`aria-hidden`). The package ships no
  copy: pass translated text.
- `tone`, `line` and every glyph inherit `currentColor`. `color` breeds use
  fixed illustration colours, and `backdrop={false}` removes their tile.
- `duotone` tints with half-strength `--ds-accent`; override it with
  `--ds-pet-icon-accent`. Without a brand stylesheet it renders as `line`.
- For motion, target `[data-part]`: `head`, `body`, `ear-left`, `ear-right`,
  `eye`, `pupil`, `tongue`, `bow` (`color` only: the others are masks).

## Dogs

| `breed`                | Portuguese                   | `coat`                                                                                                                                                                     |
| ---------------------- | ---------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `caramelo`             | Vira-lata caramelo           | `caramel` (Caramelo), `black` (Pretinho), `white` (Branquinho), `brown` (Marrom), `cream` (Creme), `gray` (Cinza), `brindle` (Tigrado), `black-and-tan` (Preto e castanho) |
| `golden-retriever`     | Golden retriever             | `golden` (Dourado), `cream` (Creme), `red` (Avermelhado)                                                                                                                   |
| `labrador-retriever`   | Labrador                     | `chocolate` (Chocolate), `yellow` (Amarelo), `black` (Preto), `red` (Vermelho)                                                                                             |
| `beagle`               | Beagle                       | `tricolor` (Tricolor), `lemon` (Limão), `red` (Vermelho)                                                                                                                   |
| `corgi`                | Corgi                        | `red` (Ruivo), `tricolor` (Tricolor), `sand` (Areia)                                                                                                                       |
| `siberian-husky`       | Husky siberiano              | `gray` (Cinza), `black` (Preto), `copper` (Cobre), `white` (Branco)                                                                                                        |
| `german-shepherd`      | Pastor alemão                | `black-saddle` (Capa preta), `black` (Preto), `white` (Branco)                                                                                                             |
| `border-collie`        | Border collie                | `black` (Preto), `red` (Vermelho), `blue-merle` (Blue merle), `chocolate` (Chocolate)                                                                                      |
| `dalmatian`            | Dálmata                      | `black` (Preto), `liver` (Fígado)                                                                                                                                          |
| `pug`                  | Pug                          | `apricot` (Abricó), `black` (Preto)                                                                                                                                        |
| `french-bulldog`       | Buldogue francês             | `blue` (Azul), `fawn` (Fulvo), `brindle` (Tigrado), `black` (Preto), `chocolate` (Chocolate), `cream` (Creme), `white` (Branco)                                            |
| `poodle`               | Poodle                       | `apricot` (Abricó), `white` (Branco), `black` (Preto), `chocolate` (Chocolate), `cream` (Creme), `gray` (Cinza), `red` (Vermelho)                                          |
| `dachshund`            | Salsicha (dachshund)         | `black-and-tan` (Preto e castanho), `red` (Vermelho), `cream` (Creme), `chocolate` (Chocolate)                                                                             |
| `yorkshire-terrier`    | Yorkshire                    | `blue-and-tan` (Azul e fogo), `parti` (Parti)                                                                                                                              |
| `schnauzer`            | Schnauzer                    | `salt-and-pepper` (Sal e pimenta), `black` (Preto), `white` (Branco)                                                                                                       |
| `shih-tzu`             | Shih tzu                     | `gold-and-white` (Dourado e branco), `black-and-white` (Preto e branco), `liver` (Fígado), `gray` (Cinza), `white` (Branco)                                                |
| `german-spitz`         | Spitz alemão                 | `orange` (Laranja), `white` (Branco), `black` (Preto), `chocolate` (Chocolate), `cream` (Creme), `gray` (Cinza)                                                            |
| `shiba-inu`            | Shiba inu                    | `red` (Vermelho), `black-and-tan` (Preto e castanho), `cream` (Creme)                                                                                                      |
| `rottweiler`           | Rottweiler                   | `classic` (Clássico)                                                                                                                                                       |
| `pit-bull`             | Pit bull                     | `blue` (Azul), `brown` (Marrom), `black` (Preto), `brindle` (Tigrado), `fawn` (Fulvo), `red` (Vermelho), `white` (Branco)                                                  |
| `pinscher`             | Pinscher                     | `black-and-tan` (Preto e castanho), `red` (Vermelho), `blue` (Azul), `chocolate` (Chocolate)                                                                               |
| `maltese`              | Maltês                       | `white` (Branco)                                                                                                                                                           |
| `australian-shepherd`  | Pastor australiano           | `blue-merle` (Blue merle), `red-merle` (Red merle), `black` (Pretinho), `red` (Avermelhado)                                                                                |
| `jack-russell`         | Jack russell                 | `tan-and-white` (undefined), `black-and-white` (Preto e branco), `tricolor` (Tricolor)                                                                                     |
| `cocker-spaniel`       | Cocker spaniel               | `golden` (Dourado), `red` (Avermelhado), `black` (Pretinho), `chocolate` (Chocolate), `cream` (Creme)                                                                      |
| `boxer`                | Boxer                        | `fawn` (Fulvo), `brindle` (Tigrado), `white` (Branquinho)                                                                                                                  |
| `chihuahua`            | Chihuahua                    | `fawn` (Fulvo), `cream` (Creme), `black` (Pretinho), `chocolate` (Chocolate), `red` (Avermelhado), `white` (Branquinho)                                                    |
| `bernese-mountain-dog` | Bernese                      | `tricolor` (Tricolor)                                                                                                                                                      |
| `english-bulldog`      | Buldogue inglês              | `red` (Avermelhado), `fawn` (Fulvo), `brindle` (Tigrado), `white` (Branquinho)                                                                                             |
| `belgian-shepherd`     | Pastor belga (malinois)      | `fawn` (Fulvo), `red` (Avermelhado), `black` (Pretinho)                                                                                                                    |
| `cane-corso`           | Cane corso                   | `black` (Pretinho), `gray` (Cinza), `fawn` (Fulvo), `brindle` (Tigrado)                                                                                                    |
| `doberman`             | Dobermann                    | `black-and-tan` (Preto e castanho), `chocolate` (Chocolate), `blue` (Azul)                                                                                                 |
| `great-dane`           | Dogue alemão                 | `fawn` (Fulvo), `black` (Pretinho), `blue` (Azul), `brindle` (Tigrado), `harlequin` (Arlequim)                                                                             |
| `saint-bernard`        | São bernardo                 | `red` (Avermelhado), `brown` (Marrom), `golden` (Dourado)                                                                                                                  |
| `akita`                | Akita                        | `red` (Avermelhado), `brindle` (Tigrado), `white` (Branquinho)                                                                                                             |
| `samoyed`              | Samoieda                     | `white` (Branquinho), `cream` (Creme)                                                                                                                                      |
| `chow-chow`            | Chow chow                    | `red` (Avermelhado), `cream` (Creme), `black` (Pretinho), `blue` (Azul)                                                                                                    |
| `lhasa-apso`           | Lhasa apso                   | `golden` (Dourado), `white` (Branquinho), `gray` (Cinza), `black` (Pretinho)                                                                                               |
| `bichon-frise`         | Bichon frisé                 | `white` (Branquinho)                                                                                                                                                       |
| `coton-de-tulear`      | Coton de Tulear              | `white` (Branquinho)                                                                                                                                                       |
| `cavalier`             | Cavalier king charles        | `blenheim` (Vermelho e branco), `tricolor` (Tricolor), `black-and-tan` (Preto e castanho), `ruby` (Ruivo (ruby)                                                            |
| `west-highland`        | West highland (westie)       | `white` (Branquinho)                                                                                                                                                       |
| `boston-terrier`       | Boston terrier               | `black` (Pretinho), `brindle` (Tigrado), `chocolate` (Chocolate)                                                                                                           |
| `weimaraner`           | Weimaraner                   | `gray` (Cinza)                                                                                                                                                             |
| `brittany`             | Spaniel bretão               | `orange` (Laranja), `liver` (Fígado), `black` (Pretinho)                                                                                                                   |
| `basset-hound`         | Basset hound                 | `tricolor` (Tricolor), `red` (Avermelhado), `lemon` (Limão)                                                                                                                |
| `greyhound`            | Galgo                        | `fawn` (Fulvo), `black` (Pretinho), `blue` (Azul), `brindle` (Tigrado), `red` (Avermelhado), `white` (Branquinho)                                                          |
| `shar-pei`             | Shar-pei                     | `fawn` (Fulvo), `red` (Avermelhado), `cream` (Creme), `black` (Pretinho), `chocolate` (Chocolate), `blue` (Azul)                                                           |
| `fila-brasileiro`      | Fila brasileiro              | `fawn` (Fulvo), `brindle` (Tigrado), `black` (Pretinho)                                                                                                                    |
| `dogue-de-bordeaux`    | Dogue de Bordeaux            | `red` (Avermelhado), `fawn` (Fulvo)                                                                                                                                        |
| `newfoundland`         | Terra-nova                   | `black` (Pretinho), `brown` (Marrom), `gray` (Cinza)                                                                                                                       |
| `great-pyrenees`       | Cão de montanha dos Pirenéus | `white` (Branquinho)                                                                                                                                                       |
| `pekingese`            | Pequinês                     | `fawn` (Fulvo), `red` (Avermelhado), `cream` (Creme), `black` (Pretinho), `white` (Branquinho)                                                                             |
| `estrela-mountain-dog` | Cão da serra da Estrela      | `fawn` (Fulvo), `gray` (Cinza), `brindle` (Tigrado)                                                                                                                        |
| `portuguese-water-dog` | Cão d'água português         | `black` (Pretinho), `brown` (Marrom), `white` (Branquinho)                                                                                                                 |
| `portuguese-podengo`   | Podengo português            | `fawn` (Fulvo), `yellow` (Amarelo), `black` (Pretinho)                                                                                                                     |
| `bull-terrier`         | Bull terrier                 | `white` (Branquinho), `brindle` (Tigrado), `red` (Avermelhado), `black` (Pretinho), `fawn` (Fulvo)                                                                         |
| `papillon`             | Papillon                     | `red` (Avermelhado), `black` (Pretinho), `brown` (Marrom), `lemon` (Limão)                                                                                                 |
| `vizsla`               | Vizsla                       | `red` (Avermelhado)                                                                                                                                                        |
| `irish-setter`         | Setter irlandês              | `red` (Avermelhado)                                                                                                                                                        |
| `rough-collie`         | Collie                       | `golden` (Dourado), `tricolor` (Tricolor), `blue-merle` (Blue merle)                                                                                                       |
| `patched-dog`          | Vira-lata malhado            | `black` (Pretinho), `caramel` (Caramelo), `brown` (Marrom), `gray` (Cinza)                                                                                                 |

## Cats

| `breed`              | Portuguese            | `coat`                                                                                                                                                            |
| -------------------- | --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `tabby`              | Vira-lata rajado      | `orange` (Laranja), `gray` (Cinza), `brown` (Marrom), `cream` (Creme), `tortie` (Escama de tartaruga)                                                             |
| `siamese`            | Siamês                | `seal` (Seal), `blue` (Blue), `lilac` (Lilac), `chocolate` (Chocolate), `red` (Vermelho)                                                                          |
| `tuxedo`             | Frajola               | `black` (Preto), `gray` (Cinza), `orange` (Laranja), `chocolate` (Chocolate), `cream` (Creme)                                                                     |
| `calico`             | Tricolor (calico)     | `classic` (Clássica), `dilute` (Diluída)                                                                                                                          |
| `british-shorthair`  | British shorthair     | `blue` (Azul), `cream` (Creme), `chocolate` (Chocolate), `black` (Preto), `red` (Vermelho), `white` (Branco), `lilac` (Lilac)                                     |
| `persian`            | Persa                 | `cream` (Creme), `white` (Branco), `gray` (Cinza), `black` (Preto), `red` (Vermelho), `chocolate` (Chocolate)                                                     |
| `maine-coon`         | Maine coon            | `brown` (Marrom), `silver` (Prata), `red` (Vermelho), `black` (Preto), `blue` (Azul), `cream` (Creme), `white` (Branco), `tortie` (Escama de tartaruga)           |
| `bengal`             | Bengal                | `golden` (Dourado), `snow` (Neve), `silver` (Prata), `black` (Preto)                                                                                              |
| `ragdoll`            | Ragdoll               | `blue` (Blue), `seal` (Seal), `chocolate` (Chocolate), `lilac` (Lilac), `red` (Vermelho)                                                                          |
| `sphynx`             | Sphynx                | `pink` (Rosado), `gray` (Cinza), `bicolor` (Bicolor), `black` (Preto)                                                                                             |
| `scottish-fold`      | Scottish fold         | `gray` (Cinza), `cream` (Creme), `white` (Branco), `black` (Preto), `red` (Vermelho)                                                                              |
| `abyssinian`         | Abissínio             | `ruddy` (Ruddy), `blue` (Azul), `cinnamon` (Canela), `fawn` (Fulvo)                                                                                               |
| `russian-blue`       | Azul russo            | `blue` (Azul)                                                                                                                                                     |
| `turkish-angora`     | Angorá                | `white` (Branco), `black` (Preto), `gray` (Cinza), `red` (Vermelho), `cream` (Creme)                                                                              |
| `bombay`             | Bombaim               | `black` (Preto)                                                                                                                                                   |
| `norwegian-forest`   | Norueguês da floresta | `brown` (Marrom), `silver` (Prata), `blue` (Azul), `black` (Pretinho), `red` (Avermelhado), `cream` (Creme), `white` (Branquinho), `tortie` (Escama de tartaruga) |
| `birman`             | Sagrado da Birmânia   | `seal` (Seal), `blue` (Azul), `chocolate` (Chocolate), `lilac` (Lilac), `red` (Avermelhado)                                                                       |
| `chartreux`          | Chartreux             | `blue` (Azul)                                                                                                                                                     |
| `exotic-shorthair`   | Exótico               | `red` (Avermelhado), `cream` (Creme), `blue` (Azul), `black` (Pretinho), `white` (Branquinho), `brown` (Marrom)                                                   |
| `oriental-shorthair` | Oriental              | `black` (Pretinho), `chocolate` (Chocolate), `blue` (Azul), `red` (Avermelhado), `cream` (Creme), `white` (Branquinho), `lilac` (Lilac)                           |
| `devon-rex`          | Devon rex             | `gray` (Cinza), `black` (Pretinho), `white` (Branquinho), `red` (Avermelhado), `cream` (Creme), `chocolate` (Chocolate)                                           |
| `cornish-rex`        | Cornish rex           | `gray` (Cinza), `black` (Pretinho), `white` (Branquinho), `red` (Avermelhado), `cream` (Creme), `chocolate` (Chocolate)                                           |
| `siberian-cat`       | Siberiano             | `brown` (Marrom), `silver` (Prata), `black` (Pretinho), `blue` (Azul), `red` (Avermelhado), `cream` (Creme), `white` (Branquinho)                                 |
| `burmese`            | Burmês                | `brown` (Marrom), `chocolate` (Chocolate), `blue` (Azul), `lilac` (Lilac), `red` (Avermelhado), `cream` (Creme)                                                   |
| `himalayan`          | Himalaio              | `seal` (Seal), `blue` (Azul), `chocolate` (Chocolate), `red` (Avermelhado), `lilac` (Lilac)                                                                       |
| `american-shorthair` | American shorthair    | `silver` (Prata), `brown` (Marrom), `red` (Avermelhado), `black` (Pretinho), `blue` (Azul), `white` (Branquinho)                                                  |
| `savannah`           | Savannah              | `golden` (Dourado), `silver` (Prata), `black` (Pretinho)                                                                                                          |
| `solid-cat`          | Vira-lata de uma cor  | `black` (Pretinho), `white` (Branquinho), `gray` (Cinza), `orange` (Laranja), `cream` (Creme), `brown` (Marrom)                                                   |
| `patched-cat`        | Vira-lata malhado     | `black` (Pretinho), `gray` (Cinza), `orange` (Laranja), `brown` (Marrom), `cream` (Creme)                                                                         |

## Glyphs

`cat` (Gato), `dog` (Cachorro), `cat-and-dog` (Gato e cachorro), `cat-sitting` (Gato sentado), `dog-sitting` (Cachorro sentado), `cat-standing` (Gato em pé), `dog-standing` (Cachorro em pé), `cat-sleeping` (Gato dormindo), `dog-lying` (Cachorro deitado), `paw` (Pata), `paw-heart` (Amor por pets), `bone` (Osso), `fish` (Peixe), `bowl` (Ração), `ball` (Bolinha), `yarn` (Novelo), `collar` (Coleira), `kennel` (Casinha), `carrier` (Transporte), `vaccine` (Vacina), `bath` (Banho), `scale` (Peso), `award` (Premiado), `vet` (Veterinário), `scissors` (Tosa), `pedigree` (Pedigree), `adoption` (Adoção), `microchip` (Microchip), `male` (Macho), `female` (Fêmea), `home` (Início), `heart` (Favorito), `search` (Busca), `calendar` (Agenda), `bell` (Aviso), `chat` (Conversa), `map-pin` (Local), `camera` (Foto), `shield` (Verificado).

## Image files

`svg/` holds every icon as a standalone file, for places React does not reach
(Figma, e-mail, print): `svg/dogs/beagle/tricolor-color.svg`,
`svg/cats/bengal/silver-line.svg`, `svg/glyphs/duotone/paw.svg`. Breeds also have
a `-line-small` file with a heavier outline, for 32px and below. The folder is in
the repo, not in the npm package.

The files are generated: change the component, then run
`nx run pet-icons:export-svg`. `verify-svg` fails when they are out of date.

## Adding an icon

1. Breed: `src/lib/breeds/NameIcon.ts`, `defineBreed` plus `createBreedIcon`.
   Draw through the `pen` it receives, on the 96 grid, so the three variants come
   from one drawing. Glyph: `src/lib/glyphs/NameIcon.ts`, on the 24 grid.
2. Register it in the family's `registry.ts` and export it from `src/index.ts`.
   The specs fail when a registered icon has no exported component.
3. `nx run pet-icons:export-svg`, then
   `nx run-many -t test typecheck lint verify-tree-shaking verify-svg --projects=pet-icons`.
