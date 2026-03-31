export type Alignment =
  | 'Lawful Good' | 'Neutral Good' | 'Chaotic Good'
  | 'Lawful Neutral' | 'True Neutral' | 'Chaotic Neutral'
  | 'Lawful Evil' | 'Neutral Evil' | 'Chaotic Evil'
  | 'Unaligned';

export type ProficiencyLevel = 0 | 0.5 | 1 | 2;
// 0 = none, 0.5 = half-prof, 1 = proficient, 2 = expertise

export interface CharacterClass {
  className: string;
  level: number;
  subclass?: string;
  hitDie: number;
}

export interface AbilityScore {
  score: number;
  modifier: number;
  savingThrowProficient: boolean;
}

export interface AbilityScores {
  str: AbilityScore;
  dex: AbilityScore;
  con: AbilityScore;
  int: AbilityScore;
  wis: AbilityScore;
  cha: AbilityScore;
}

export interface HP {
  current: number;
  max: number;
  temp: number;
}

export interface Speed {
  walk: number;
  fly: number;
  swim: number;
  climb: number;
  burrow: number;
}

export interface HitDice {
  dieType: number;
  total: number;
  remaining: number;
}

export interface DeathSaves {
  successes: number;
  failures: number;
}

export interface Skill {
  proficiency: ProficiencyLevel;
  bonus: number;
}

export interface Skills {
  acrobatics: Skill;
  animalHandling: Skill;
  arcana: Skill;
  athletics: Skill;
  deception: Skill;
  history: Skill;
  insight: Skill;
  intimidation: Skill;
  investigation: Skill;
  medicine: Skill;
  nature: Skill;
  perception: Skill;
  performance: Skill;
  persuasion: Skill;
  religion: Skill;
  sleightOfHand: Skill;
  stealth: Skill;
  survival: Skill;
}

export interface Senses {
  darkvision: number;
  blindsight: number;
  tremorsense: number;
  truesight: number;
  passivePerception: number;
  passiveInvestigation: number;
  passiveInsight: number;
}

export interface Proficiencies {
  armor: string[];
  weapons: string[];
  tools: string[];
  languages: string[];
  weaponMasteries: string[];
}

export type FeatureSource = 'class' | 'species' | 'background' | 'feat' | 'other';

export interface Feature {
  id: string;
  name: string;
  source: FeatureSource;
  sourceDetail: string;
  description: string;
  level?: number;
}

export interface SpellSlotLevel {
  total: number;
  used: number;
}

export interface SpellSlots {
  1: SpellSlotLevel;
  2: SpellSlotLevel;
  3: SpellSlotLevel;
  4: SpellSlotLevel;
  5: SpellSlotLevel;
  6: SpellSlotLevel;
  7: SpellSlotLevel;
  8: SpellSlotLevel;
  9: SpellSlotLevel;
}

export type SpellSchool =
  | 'Abjuration' | 'Conjuration' | 'Divination' | 'Enchantment'
  | 'Evocation' | 'Illusion' | 'Necromancy' | 'Transmutation';

export interface Spell {
  id: string;
  name: string;
  level: number; // 0 = cantrip
  school: SpellSchool | string;
  castingTime: string;
  range: string;
  components: string;
  duration: string;
  description: string;
  prepared?: boolean;
  ritual?: boolean;
  concentration?: boolean;
}

export interface Spellcasting {
  spellcastingAbility: keyof AbilityScores | '';
  spellSaveDC: number;
  spellAttackBonus: number;
  slots: SpellSlots;
  spells: Spell[];
}

export type ItemType = 'weapon' | 'armor' | 'gear' | 'magic';

export interface EquipmentItem {
  id: string;
  name: string;
  type: ItemType;
  quantity: number;
  weight: number;
  value: number;
  equipped: boolean;
  description: string;
  properties?: string[];
}

export interface Currency {
  pp: number;
  gp: number;
  ep: number;
  sp: number;
  cp: number;
}

export interface Biography {
  trait: string;
  ideal: string;
  bond: string;
  flaw: string;
  backstory: string;
  appearance: string;
  age: string;
  height: string;
  weight: string;
  eyes: string;
  skin: string;
  hair: string;
}

export interface Character {
  id: string;
  name: string;
  portrait?: string;
  alignment: Alignment | string;
  species: string;
  creatureType: string;
  background: string;
  xp: number;

  classes: CharacterClass[];
  totalLevel: number;

  abilityScores: AbilityScores;

  hp: HP;
  ac: number;
  initiative: number;
  speed: Speed;
  proficiencyBonus: number;
  hitDice: HitDice[];
  deathSaves: DeathSaves;
  inspiration: boolean;
  exhaustion: number;

  skills: Skills;
  senses: Senses;

  proficiencies: Proficiencies;

  damageResistances: string[];
  damageImmunities: string[];
  damageVulnerabilities: string[];
  conditionImmunities: string[];

  features: Feature[];
  spellcasting: Spellcasting;
  conditions: string[];
  attunementSlots: { total: number; used: number };

  equipment: EquipmentItem[];
  currency: Currency;
  biography: Biography;
}
