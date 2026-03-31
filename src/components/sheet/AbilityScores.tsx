import type { AbilityScores as AbilityScoresType } from '@/lib/types/character';
import { formatModifier } from '@/lib/utils/helpers';
import { Card } from '@/components/ui/Card';

interface Props { abilityScores: AbilityScoresType; proficiencyBonus: number }

const ABILITY_LABELS: Record<string, string> = {
  str: 'Strength', dex: 'Dexterity', con: 'Constitution',
  int: 'Intelligence', wis: 'Wisdom', cha: 'Charisma',
};

export function AbilityScores({ abilityScores }: Props) {
  const entries = Object.entries(abilityScores) as [string, { score: number; modifier: number; savingThrowProficient: boolean }][];

  return (
    <Card title="Ability Scores">
      <div className="grid grid-cols-2 gap-2">
        {entries.map(([key, ability]) => (
          <div key={key} className="flex flex-col items-center bg-stone-900/60 border border-gold/20 rounded-lg py-3 px-2">
            <span className="text-gold/60 text-[10px] uppercase tracking-widest mb-1">
              {key.toUpperCase()}
            </span>
            <span className="font-display text-2xl text-parchment font-bold leading-none">
              {formatModifier(ability.modifier)}
            </span>
            <span className="text-parchment/50 text-sm mt-1">{ability.score}</span>
            <span className="text-[9px] text-parchment/30 uppercase tracking-wider mt-1 text-center leading-tight">
              {ABILITY_LABELS[key]}
            </span>
            {ability.savingThrowProficient && (
              <span className="mt-1 w-1.5 h-1.5 rounded-full bg-gold" title="Save proficient" />
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}
