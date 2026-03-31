import type { Character } from '@/lib/types/character';

interface Props { character: Character }

export function ClassHeader({ character }: Props) {
  const classLine = character.classes
    .map((c) => `${c.className}${c.subclass ? ` (${c.subclass})` : ''} ${c.level}`)
    .join(' / ');

  const xpNeeded = [0, 300, 900, 2700, 6500, 14000, 23000, 34000, 48000, 64000,
    85000, 100000, 120000, 140000, 165000, 195000, 225000, 265000, 305000, 355000];
  const currentXpNeeded = xpNeeded[character.totalLevel] ?? xpNeeded[xpNeeded.length - 1];
  const prevXp = xpNeeded[character.totalLevel - 1] ?? 0;
  const xpPct = currentXpNeeded > prevXp
    ? Math.min(100, ((character.xp - prevXp) / (currentXpNeeded - prevXp)) * 100)
    : 100;

  return (
    <div className="bg-stone-950 border border-gold/30 rounded-xl p-5 mb-4">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-3xl text-gold tracking-wide">{character.name}</h1>
          <p className="text-parchment/60 mt-1 text-sm">
            {character.species}
            {character.creatureType && character.creatureType !== 'humanoid' && ` (${character.creatureType})`}
            {character.background && ` · ${character.background}`}
            {character.alignment && ` · ${character.alignment}`}
          </p>
          <p className="text-parchment/80 mt-1 font-display text-sm">{classLine}</p>
        </div>
        <div className="text-right">
          <div className="inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-lg px-4 py-2">
            <span className="text-parchment/50 text-xs uppercase tracking-wider">Level</span>
            <span className="font-display text-3xl text-gold">{character.totalLevel}</span>
          </div>
        </div>
      </div>

      {/* XP bar */}
      {character.xp >= 0 && character.totalLevel < 20 && (
        <div className="mt-3">
          <div className="flex justify-between text-xs text-parchment/40 mb-1">
            <span>{character.xp.toLocaleString()} XP</span>
            <span>Next: {currentXpNeeded.toLocaleString()} XP</span>
          </div>
          <div className="h-1.5 bg-stone-700 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-gold-dark to-gold rounded-full transition-all"
              style={{ width: `${xpPct}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
}
