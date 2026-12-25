import { catGlyph } from '../glyphs/CatIcon';
import { dogGlyph } from '../glyphs/DogIcon';
import { catAndDogGlyph } from '../glyphs/CatAndDogIcon';
import { catSittingGlyph } from '../glyphs/CatSittingIcon';
import { dogSittingGlyph } from '../glyphs/DogSittingIcon';
import { catStandingGlyph } from '../glyphs/CatStandingIcon';
import { dogStandingGlyph } from '../glyphs/DogStandingIcon';
import { catSleepingGlyph } from '../glyphs/CatSleepingIcon';
import { dogLyingGlyph } from '../glyphs/DogLyingIcon';
import { pawGlyph } from '../glyphs/PawIcon';
import { pawHeartGlyph } from '../glyphs/PawHeartIcon';
import { boneGlyph } from '../glyphs/BoneIcon';
import { fishGlyph } from '../glyphs/FishIcon';
import { bowlGlyph } from '../glyphs/BowlIcon';
import { ballGlyph } from '../glyphs/BallIcon';
import { yarnGlyph } from '../glyphs/YarnIcon';
import { collarGlyph } from '../glyphs/CollarIcon';
import { kennelGlyph } from '../glyphs/KennelIcon';
import { carrierGlyph } from '../glyphs/CarrierIcon';
import { vaccineGlyph } from '../glyphs/VaccineIcon';
import { bathGlyph } from '../glyphs/BathIcon';
import { scaleGlyph } from '../glyphs/ScaleIcon';
import { awardGlyph } from '../glyphs/AwardIcon';
import { vetGlyph } from '../glyphs/VetIcon';
import { scissorsGlyph } from '../glyphs/ScissorsIcon';
import { pedigreeGlyph } from '../glyphs/PedigreeIcon';
import { adoptionGlyph } from '../glyphs/AdoptionIcon';
import { microchipGlyph } from '../glyphs/MicrochipIcon';
import { maleGlyph } from '../glyphs/MaleIcon';
import { femaleGlyph } from '../glyphs/FemaleIcon';
import { homeGlyph } from '../glyphs/HomeIcon';
import { heartGlyph } from '../glyphs/HeartIcon';
import { searchGlyph } from '../glyphs/SearchIcon';
import { calendarGlyph } from '../glyphs/CalendarIcon';
import { bellGlyph } from '../glyphs/BellIcon';
import { chatGlyph } from '../glyphs/ChatIcon';
import { mapPinGlyph } from '../glyphs/MapPinIcon';
import { cameraGlyph } from '../glyphs/CameraIcon';
import { shieldGlyph } from '../glyphs/ShieldIcon';

/** Every glyph, in display order. */
export const glyphs = {
  cat: catGlyph,
  dog: dogGlyph,
  'cat-and-dog': catAndDogGlyph,
  'cat-sitting': catSittingGlyph,
  'dog-sitting': dogSittingGlyph,
  'cat-standing': catStandingGlyph,
  'dog-standing': dogStandingGlyph,
  'cat-sleeping': catSleepingGlyph,
  'dog-lying': dogLyingGlyph,
  paw: pawGlyph,
  'paw-heart': pawHeartGlyph,
  bone: boneGlyph,
  fish: fishGlyph,
  bowl: bowlGlyph,
  ball: ballGlyph,
  yarn: yarnGlyph,
  collar: collarGlyph,
  kennel: kennelGlyph,
  carrier: carrierGlyph,
  vaccine: vaccineGlyph,
  bath: bathGlyph,
  scale: scaleGlyph,
  award: awardGlyph,
  vet: vetGlyph,
  scissors: scissorsGlyph,
  pedigree: pedigreeGlyph,
  adoption: adoptionGlyph,
  microchip: microchipGlyph,
  male: maleGlyph,
  female: femaleGlyph,
  home: homeGlyph,
  heart: heartGlyph,
  search: searchGlyph,
  calendar: calendarGlyph,
  bell: bellGlyph,
  chat: chatGlyph,
  'map-pin': mapPinGlyph,
  camera: cameraGlyph,
  shield: shieldGlyph,
} as const;

export type GlyphName = keyof typeof glyphs;

/** Every glyph name, in display order. */
export const GLYPH_NAMES = Object.keys(glyphs) as GlyphName[];
