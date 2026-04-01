export interface FoundryAbility {
  value: number;
  proficient?: number;
  mod?: number;
}

export interface FoundryHP {
  value: number;
  max: number;
  temp: number;
  tempmax?: number;
}

export interface FoundryAC {
  value: number;
  flat?: number;
  calc?: string;
}

export interface FoundryMovement {
  walk: number;
  fly: number;
  swim: number;
  climb: number;
  burrow: number;
  hover?: boolean;
  units?: string;
}

export interface FoundryInit {
  total: number;
  value?: number;
  bonus?: number;
}

export interface FoundryHD {
  [key: string]: { spent: number; max: number };
}

export interface FoundrySkill {
  value: number; // 0=none, 1=proficient, 2=expertise
  total: number;
  passive?: number;
  prof?: { multiplier: number };
}

export interface FoundrySpellLevel {
  value: number;
  max: number;
  override?: number | null;
}

export interface FoundryTraits {
  weaponProf?: { value: string[]; custom?: string };
  armorProf?: { value: string[]; custom?: string };
  toolProf?: { value: string[]; custom?: string };
  languages?: { value: string[]; custom?: string };
  di?: { value: string[]; custom?: string }; // damage immunities
  dr?: { value: string[]; custom?: string }; // damage resistances
  dv?: { value: string[]; custom?: string }; // damage vulnerabilities
  ci?: { value: string[]; custom?: string }; // condition immunities
}

export interface FoundryDetails {
  race?: string;
  species?: { label?: string };
  background?: string | { name?: string };
  alignment?: string;
  xp?: { value: number };
  type?: { value?: string; custom?: string };
  age?: string;
  height?: string;
  weight?: string;
  eyes?: string;
  skin?: string;
  hair?: string;
  appearance?: string;
  trait?: string;
  ideal?: string;
  bond?: string;
  flaw?: string;
  biography?: { value?: string };
}

export interface FoundrySystem {
  abilities: {
    str: FoundryAbility;
    dex: FoundryAbility;
    con: FoundryAbility;
    int: FoundryAbility;
    wis: FoundryAbility;
    cha: FoundryAbility;
  };
  attributes: {
    hp: FoundryHP;
    ac: FoundryAC;
    movement: FoundryMovement;
    init: FoundryInit;
    prof: number;
    hd?: FoundryHD;
    inspiration?: boolean;
    exhaustion?: number;
    death?: { success: number; failure: number };
    spellcasting?: string;
    spelldc?: number;
  };
  skills: {
    acr: FoundrySkill;
    ani: FoundrySkill;
    arc: FoundrySkill;
    ath: FoundrySkill;
    dec: FoundrySkill;
    his: FoundrySkill;
    ins: FoundrySkill;
    itm: FoundrySkill;
    inv: FoundrySkill;
    med: FoundrySkill;
    nat: FoundrySkill;
    prc: FoundrySkill;
    prf: FoundrySkill;
    per: FoundrySkill;
    rel: FoundrySkill;
    slt: FoundrySkill;
    ste: FoundrySkill;
    sur: FoundrySkill;
  };
  spells: {
    spell0?: FoundrySpellLevel;
    spell1: FoundrySpellLevel;
    spell2: FoundrySpellLevel;
    spell3: FoundrySpellLevel;
    spell4: FoundrySpellLevel;
    spell5: FoundrySpellLevel;
    spell6: FoundrySpellLevel;
    spell7: FoundrySpellLevel;
    spell8: FoundrySpellLevel;
    spell9: FoundrySpellLevel;
  };
  traits: FoundryTraits;
  details: FoundryDetails;
  currency?: {
    pp: number;
    gp: number;
    ep: number;
    sp: number;
    cp: number;
  };
}

export interface FoundryItemSystem {
  description?: { value?: string };
  levels?: number;
  hitDice?: string; // e.g. "d10"
  hd?: number;
  subclass?: { label?: string };
  level?: number;
  school?: string;
  activation?: { type?: string; cost?: number };
  range?: { value?: number | null; units?: string };
  components?: {
    vocal?: boolean;
    somatic?: boolean;
    material?: boolean;
    ritual?: boolean;
    concentration?: boolean;
    value?: string;
  };
  duration?: { value?: number | null; units?: string };
  preparation?: { mode?: string; prepared?: boolean };
  quantity?: number;
  weight?: { value?: number };
  price?: { value?: number; denomination?: string };
  equipped?: boolean;
  attunement?: number;
  armor?: { value?: number };
  damage?: { parts?: [string, string][] };
  properties?: Record<string, boolean> | string[];
}

export interface FoundryItem {
  _id?: string;
  name: string;
  type: string;
  img?: string;
  system: FoundryItemSystem;
  flags?: Record<string, unknown>;
}

export interface FoundryActor {
  _id?: string;
  name: string;
  type?: string;
  img?: string;
  system: FoundrySystem;
  items: FoundryItem[];
  flags?: Record<string, unknown>;
  prototypeToken?: { name?: string };
}
