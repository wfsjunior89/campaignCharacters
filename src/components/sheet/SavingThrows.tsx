import type { AbilityScores } from '@/lib/types/character';
import { formatModifier } from '@/lib/utils/helpers';
import { Card } from '@/components/ui/Card';

interface Props { abilityScores: AbilityScores; proficiencyBonus: number }

const ABILITIES: [keyof AbilityScores, string][] = [
  ['str', 'Strength'], ['dex', 'Dexterity'], ['con', 'Constitution'],
  ['int', 'Intelligence'], ['wis', 'Wisdom'], ['cha', 'Charisma'],
];

export function SavingThrows({ abilityScores, proficiencyBonus }: Props) {
  return (
    <Card title="Saving Throws">
      <div className="space-y-1.5">
        {ABILITIES.map(([key, label]) => {
          const ability = abilityScores[key];
          const total = ability.modifier + (ability.savingThrowProficient ? proficiencyBonus : 0);
          return (
            <div key={key} className="flex items-center gap-2">
              <span
                className={`proficiency-dot ${ability.savingThrowProficient ? 'proficient' : 'none'}`}
                title={ability.savingThrowProficient ? 'Proficient' : 'Not proficient'}
              />
              <span className="flex-1 text-sm text-parchment/70">{label}</span>
              <span className={`text-sm font-semibold ${ability.savingThrowProficient ? 'text-gold' : 'text-parchment/60'}`}>
                {formatModifier(total)}
              </span>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
