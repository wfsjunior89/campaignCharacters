import { v4 as uuidv4 } from 'uuid';
import type { FoundryActor, FoundryItem } from '../types/foundry';
import type {
  Character,
  CharacterClass,
  AbilityScore,
  AbilityScores,
  Skill,
  Skills,
  Feature,
  Spell,
  EquipmentItem,
  HitDice,
  SpellSlots,
} from '../types/character';
import { getModifier, getProfBonus } from './helpers';

function mapProfLevel(val: number): 0 | 0.5 | 1 | 2 {
  if (val === 2) return 2;
  if (val === 1) return 1;
  if (val === 0.5) return 0.5;
  return 0;
}

function stripHtml(html: string): string {
  return html?.replace(/<[^>]*>/g, '').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').trim() ?? '';
}

function getStringList(obj?: { value?: string[]; custom?: string }): string[] {
  const arr = obj?.value ?? [];
  const custom = obj?.custom ? obj.custom.split(';').map(s => s.trim()).filter(Boolean) : [];
  return [...arr, ...custom];
}

export function importFromFoundry(raw: FoundryActor): Character {
  const sys = raw.system;
  const items: FoundryItem[] = raw.items ?? [];

  // --- Ability Scores ---
  const abilities = sys.abilities;
  function mapAbility(key: keyof typeof abilities, saveProficient: boolean): AbilityScore {
    const score = abilities[key]?.value ?? 10;
    return {
      score,
      modifier: getModifier(score),
      savingThrowProficient: saveProficient,
    };
  }

  // Detect save proficiencies — Foundry stores them on abilities[x].proficient
  const abilityScores: AbilityScores = {
    str: mapAbility('str', !!(abilities.str as { proficient?: number })?.proficient),
    dex: mapAbility('dex', !!(abilities.dex as { proficient?: number })?.proficient),
    con: mapAbility('con', !!(abilities.con as { proficient?: number })?.proficient),
    int: mapAbility('int', !!(abilities.int as { proficient?: number })?.proficient),
    wis: mapAbility('wis', !!(abilities.wis as { proficient?: number })?.proficient),
    cha: mapAbility('cha', !!(abilities.cha as { proficient?: number })?.proficient),
  };

  // --- Classes ---
  const classItems = items.filter(i => i.type === 'class');
  const classes: CharacterClass[] = classItems.map(ci => {
    // Parse hit die from "d10" string or numeric hd field, fallback to class-based defaults
    let hitDie = 8;
    if (ci.system.hitDice) {
      const parsed = parseInt(ci.system.hitDice.replace(/\D/g, ''), 10);
      if (!isNaN(parsed)) hitDie = parsed;
    } else if (ci.system.hd) {
      hitDie = ci.system.hd;
    }
    return {
      className: ci.name,
      level: ci.system.levels ?? 1,
      subclass: ci.system.subclass?.label ?? undefined,
      hitDie,
    };
  });
  if (classes.length === 0) {
    classes.push({ className: 'Unknown', level: 1, hitDie: 8 });
  }
  const totalLevel = classes.reduce((s, c) => s + c.level, 0);
  const profBonus = sys.attributes.prof ?? getProfBonus(totalLevel);

  // --- Skills ---
  const sk = sys.skills;
  function mapSkill(foundrySkill: { value: number; total: number }): Skill {
    return {
      proficiency: mapProfLevel(foundrySkill?.value ?? 0),
      bonus: foundrySkill?.total ?? 0,
    };
  }
  const skills: Skills = {
    acrobatics: mapSkill(sk.acr),
    animalHandling: mapSkill(sk.ani),
    arcana: mapSkill(sk.arc),
    athletics: mapSkill(sk.ath),
    deception: mapSkill(sk.dec),
    history: mapSkill(sk.his),
    insight: mapSkill(sk.ins),
    intimidation: mapSkill(sk.itm),
    investigation: mapSkill(sk.inv),
    medicine: mapSkill(sk.med),
    nature: mapSkill(sk.nat),
    perception: mapSkill(sk.prc),
    performance: mapSkill(sk.prf),
    persuasion: mapSkill(sk.per),
    religion: mapSkill(sk.rel),
    sleightOfHand: mapSkill(sk.slt),
    stealth: mapSkill(sk.ste),
    survival: mapSkill(sk.sur),
  };

  // --- Hit Dice ---
  const hitDice: HitDice[] = classes.map(c => ({
    dieType: c.hitDie,
    total: c.level,
    remaining: c.level,
  }));

  // --- Spell Slots ---
  const spSpells = sys.spells;
  const slots: SpellSlots = {
    1: { total: spSpells.spell1?.max ?? 0, used: (spSpells.spell1?.max ?? 0) - (spSpells.spell1?.value ?? 0) },
    2: { total: spSpells.spell2?.max ?? 0, used: (spSpells.spell2?.max ?? 0) - (spSpells.spell2?.value ?? 0) },
    3: { total: spSpells.spell3?.max ?? 0, used: (spSpells.spell3?.max ?? 0) - (spSpells.spell3?.value ?? 0) },
    4: { total: spSpells.spell4?.max ?? 0, used: (spSpells.spell4?.max ?? 0) - (spSpells.spell4?.value ?? 0) },
    5: { total: spSpells.spell5?.max ?? 0, used: (spSpells.spell5?.max ?? 0) - (spSpells.spell5?.value ?? 0) },
    6: { total: spSpells.spell6?.max ?? 0, used: (spSpells.spell6?.max ?? 0) - (spSpells.spell6?.value ?? 0) },
    7: { total: spSpells.spell7?.max ?? 0, used: (spSpells.spell7?.max ?? 0) - (spSpells.spell7?.value ?? 0) },
    8: { total: spSpells.spell8?.max ?? 0, used: (spSpells.spell8?.max ?? 0) - (spSpells.spell8?.value ?? 0) },
    9: { total: spSpells.spell9?.max ?? 0, used: (spSpells.spell9?.max ?? 0) - (spSpells.spell9?.value ?? 0) },
  };

  // --- Spells ---
  const spells: Spell[] = items
    .filter(i => i.type === 'spell')
    .map(sp => {
      const s = sp.system;
      const comps: string[] = [];
      if (s.components?.vocal) comps.push('V');
      if (s.components?.somatic) comps.push('S');
      if (s.components?.material) comps.push(`M${s.components.value ? ` (${s.components.value})` : ''}`);
      const rangeVal = s.range?.value != null ? `${s.range.value} ${s.range.units ?? 'ft'}` : (s.range?.units ?? 'Self');
      const durVal = s.duration?.value != null ? `${s.duration.value} ${s.duration.units ?? ''}` : (s.duration?.units ?? 'Instantaneous');
      const castTime = s.activation?.cost != null ? `${s.activation.cost} ${s.activation.type ?? 'action'}` : (s.activation?.type ?? '1 action');
      return {
        id: uuidv4(),
        name: sp.name,
        level: s.level ?? 0,
        school: s.school ?? 'Evocation',
        castingTime: castTime,
        range: rangeVal,
        components: comps.join(', ') || 'V',
        duration: durVal,
        description: stripHtml(s.description?.value ?? ''),
        prepared: s.preparation?.prepared ?? false,
        ritual: s.components?.ritual ?? false,
        concentration: s.components?.concentration ?? false,
      };
    });

  // --- Features ---
  const features: Feature[] = items
    .filter(i => i.type === 'feat')
    .map(f => ({
      id: uuidv4(),
      name: f.name,
      source: 'feat' as const,
      sourceDetail: f.name,
      description: stripHtml(f.system.description?.value ?? ''),
    }));

  // --- Equipment ---
  const equipTypes = ['equipment', 'weapon', 'armor', 'tool', 'loot', 'backpack', 'consumable'];
  const equipment: EquipmentItem[] = items
    .filter(i => equipTypes.includes(i.type))
    .map(eq => {
      const s = eq.system;
      const propsObj = s.properties;
      let propsArr: string[] = [];
      if (Array.isArray(propsObj)) {
        propsArr = propsObj as string[];
      } else if (propsObj && typeof propsObj === 'object') {
        propsArr = Object.entries(propsObj)
          .filter(([, v]) => v === true)
          .map(([k]) => k);
      }
      let itemType: 'weapon' | 'armor' | 'gear' | 'magic' = 'gear';
      if (eq.type === 'weapon') itemType = 'weapon';
      else if (eq.type === 'armor') itemType = 'armor';
      else if (eq.img?.includes('magic') || (eq.system as { rarity?: string }).rarity) itemType = 'magic';
      return {
        id: uuidv4(),
        name: eq.name,
        type: itemType,
        quantity: s.quantity ?? 1,
        weight: s.weight?.value ?? 0,
        value: s.price?.value ?? 0,
        equipped: s.equipped ?? false,
        description: stripHtml(s.description?.value ?? ''),
        properties: propsArr,
      };
    });

  // --- Details ---
  const det = sys.details;
  const speciesLabel =
    typeof det.species === 'object' ? det.species?.label ?? ''
    : det.race ?? det.species ?? '';
  const backgroundLabel =
    typeof det.background === 'object' ? det.background?.name ?? ''
    : det.background ?? '';

  // --- Spellcasting ---
  const scAbility = (sys.attributes.spellcasting ?? '') as keyof AbilityScores | '';

  const perceptionBonus = skills.perception.bonus;

  return {
    id: uuidv4(),
    name: raw.name,
    portrait: raw.img ?? undefined,
    alignment: det.alignment ?? 'True Neutral',
    species: speciesLabel,
    creatureType: det.type?.value ?? 'humanoid',
    background: backgroundLabel,
    xp: det.xp?.value ?? 0,

    classes,
    totalLevel,

    abilityScores,

    hp: {
      current: sys.attributes.hp.value ?? 0,
      max: sys.attributes.hp.max ?? 0,
      temp: sys.attributes.hp.temp ?? 0,
    },
    ac: sys.attributes.ac.value ?? 10,
    initiative: sys.attributes.init.total ?? abilityScores.dex.modifier,
    speed: {
      walk: sys.attributes.movement.walk ?? 30,
      fly: sys.attributes.movement.fly ?? 0,
      swim: sys.attributes.movement.swim ?? 0,
      climb: sys.attributes.movement.climb ?? 0,
      burrow: sys.attributes.movement.burrow ?? 0,
    },
    proficiencyBonus: profBonus,
    hitDice,
    deathSaves: {
      successes: sys.attributes.death?.success ?? 0,
      failures: sys.attributes.death?.failure ?? 0,
    },
    inspiration: sys.attributes.inspiration ?? false,
    exhaustion: sys.attributes.exhaustion ?? 0,

    skills,
    senses: {
      darkvision: 0,
      blindsight: 0,
      tremorsense: 0,
      truesight: 0,
      passivePerception: 10 + perceptionBonus,
      passiveInvestigation: 10 + skills.investigation.bonus,
      passiveInsight: 10 + skills.insight.bonus,
    },

    proficiencies: {
      armor: getStringList(sys.traits.armorProf),
      weapons: getStringList(sys.traits.weaponProf),
      tools: getStringList(sys.traits.toolProf),
      languages: getStringList(sys.traits.languages),
      weaponMasteries: [],
    },

    damageResistances: getStringList(sys.traits.dr),
    damageImmunities: getStringList(sys.traits.di),
    damageVulnerabilities: getStringList(sys.traits.dv),
    conditionImmunities: getStringList(sys.traits.ci),

    conditions: [],
    attunementSlots: { total: 3, used: 0 },

    features,
    spellcasting: {
      spellcastingAbility: scAbility,
      spellSaveDC: sys.attributes.spelldc ?? 8 + profBonus + (scAbility ? abilityScores[scAbility].modifier : 0),
      spellAttackBonus: profBonus + (scAbility ? abilityScores[scAbility].modifier : 0),
      slots,
      spells,
    },
    equipment,
    currency: {
      pp: sys.currency?.pp ?? 0,
      gp: sys.currency?.gp ?? 0,
      ep: sys.currency?.ep ?? 0,
      sp: sys.currency?.sp ?? 0,
      cp: sys.currency?.cp ?? 0,
    },
    biography: {
      trait: stripHtml(det.trait ?? ''),
      ideal: stripHtml(det.ideal ?? ''),
      bond: stripHtml(det.bond ?? ''),
      flaw: stripHtml(det.flaw ?? ''),
      backstory: stripHtml(det.biography?.value ?? ''),
      appearance: stripHtml(det.appearance ?? ''),
      age: det.age ?? '',
      height: det.height ?? '',
      weight: det.weight ?? '',
      eyes: det.eyes ?? '',
      skin: det.skin ?? '',
      hair: det.hair ?? '',
    },
  };
}
