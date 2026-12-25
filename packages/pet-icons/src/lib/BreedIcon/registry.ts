import { caramelo } from '../breeds/CarameloIcon';
import { goldenRetriever } from '../breeds/GoldenRetrieverIcon';
import { labradorRetriever } from '../breeds/LabradorRetrieverIcon';
import { beagle } from '../breeds/BeagleIcon';
import { corgi } from '../breeds/CorgiIcon';
import { siberianHusky } from '../breeds/SiberianHuskyIcon';
import { germanShepherd } from '../breeds/GermanShepherdIcon';
import { borderCollie } from '../breeds/BorderCollieIcon';
import { dalmatian } from '../breeds/DalmatianIcon';
import { pug } from '../breeds/PugIcon';
import { frenchBulldog } from '../breeds/FrenchBulldogIcon';
import { poodle } from '../breeds/PoodleIcon';
import { dachshund } from '../breeds/DachshundIcon';
import { yorkshireTerrier } from '../breeds/YorkshireTerrierIcon';
import { schnauzer } from '../breeds/SchnauzerIcon';
import { shihTzu } from '../breeds/ShihTzuIcon';
import { germanSpitz } from '../breeds/GermanSpitzIcon';
import { shibaInu } from '../breeds/ShibaInuIcon';
import { rottweiler } from '../breeds/RottweilerIcon';
import { pitBull } from '../breeds/PitBullIcon';
import { pinscher } from '../breeds/PinscherIcon';
import { maltese } from '../breeds/MalteseIcon';
import { tabby } from '../breeds/TabbyIcon';
import { siamese } from '../breeds/SiameseIcon';
import { tuxedo } from '../breeds/TuxedoIcon';
import { calico } from '../breeds/CalicoIcon';
import { britishShorthair } from '../breeds/BritishShorthairIcon';
import { persian } from '../breeds/PersianIcon';
import { maineCoon } from '../breeds/MaineCoonIcon';
import { bengal } from '../breeds/BengalIcon';
import { ragdoll } from '../breeds/RagdollIcon';
import { sphynx } from '../breeds/SphynxIcon';
import { scottishFold } from '../breeds/ScottishFoldIcon';
import { abyssinian } from '../breeds/AbyssinianIcon';
import { russianBlue } from '../breeds/RussianBlueIcon';
import { turkishAngora } from '../breeds/TurkishAngoraIcon';
import { bombay } from '../breeds/BombayIcon';

/** Every breed, in display order: dogs first, then cats. */
export const breeds = {
  caramelo: caramelo,
  'golden-retriever': goldenRetriever,
  'labrador-retriever': labradorRetriever,
  beagle: beagle,
  corgi: corgi,
  'siberian-husky': siberianHusky,
  'german-shepherd': germanShepherd,
  'border-collie': borderCollie,
  dalmatian: dalmatian,
  pug: pug,
  'french-bulldog': frenchBulldog,
  poodle: poodle,
  dachshund: dachshund,
  'yorkshire-terrier': yorkshireTerrier,
  schnauzer: schnauzer,
  'shih-tzu': shihTzu,
  'german-spitz': germanSpitz,
  'shiba-inu': shibaInu,
  rottweiler: rottweiler,
  'pit-bull': pitBull,
  pinscher: pinscher,
  maltese: maltese,
  tabby: tabby,
  siamese: siamese,
  tuxedo: tuxedo,
  calico: calico,
  'british-shorthair': britishShorthair,
  persian: persian,
  'maine-coon': maineCoon,
  bengal: bengal,
  ragdoll: ragdoll,
  sphynx: sphynx,
  'scottish-fold': scottishFold,
  abyssinian: abyssinian,
  'russian-blue': russianBlue,
  'turkish-angora': turkishAngora,
  bombay: bombay,
} as const;

export type BreedName = keyof typeof breeds;

/** Every breed name, in display order. */
export const BREED_NAMES = Object.keys(breeds) as BreedName[];
