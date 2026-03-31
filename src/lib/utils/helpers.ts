export function getModifier(score: number): number {
  return Math.floor((score - 10) / 2);
}

export function getProfBonus(totalLevel: number): number {
  if (totalLevel <= 4) return 2;
  if (totalLevel <= 8) return 3;
  if (totalLevel <= 12) return 4;
  if (totalLevel <= 16) return 5;
  return 6;
}

export function formatModifier(n: number): string {
  return n >= 0 ? `+${n}` : `${n}`;
}

export function getSkillTotal(
  abilityMod: number,
  profBonus: number,
  profLevel: number
): number {
  return abilityMod + Math.floor(profBonus * profLevel);
}

export function getPassivePerception(perceptionTotal: number): number {
  return 10 + perceptionTotal;
}

export function getSpellSaveDC(
  profBonus: number,
  abilityMod: number
): number {
  return 8 + profBonus + abilityMod;
}

export function getSpellAttackBonus(
  profBonus: number,
  abilityMod: number
): number {
  return profBonus + abilityMod;
}

export function capitalize(str: string): string {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function totalWeight(
  items: { weight: number; quantity: number; equipped?: boolean }[]
): number {
  return items.reduce((sum, item) => sum + item.weight * item.quantity, 0);
}

export function currencyToGold(pp: number, gp: number, ep: number, sp: number, cp: number): number {
  return pp * 10 + gp + ep * 0.5 + sp * 0.1 + cp * 0.01;
}
