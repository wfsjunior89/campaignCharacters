import type { Skills, AbilityScores } from '@/lib/types/character';
import { formatModifier } from '@/lib/utils/helpers';
import { Card } from '@/components/ui/Card';

interface Props { skills: Skills; abilityScores: AbilityScores }

const SKILLS: [keyof Skills, string, keyof AbilityScores][] = [
  ['acrobatics', 'Acrobatics', 'dex'],
  ['animalHandling', 'Animal Handling', 'wis'],
  ['arcana', 'Arcana', 'int'],
  ['athletics', 'Athletics', 'str'],
  ['deception', 'Deception', 'cha'],
  ['history', 'History', 'int'],
  ['insight', 'Insight', 'wis'],
  ['intimidation', 'Intimidation', 'cha'],
  ['investigation', 'Investigation', 'int'],
  ['medicine', 'Medicine', 'wis'],
  ['nature', 'Nature', 'int'],
  ['perception', 'Perception', 'wis'],
  ['performance', 'Performance', 'cha'],
  ['persuasion', 'Persuasion', 'cha'],
  ['religion', 'Religion', 'int'],
  ['sleightOfHand', 'Sleight of Hand', 'dex'],
  ['stealth', 'Stealth', 'dex'],
  ['survival', 'Survival', 'wis'],
];

const PROF_CLASSES: Record<number, string> = {
  0: 'none',
  0.5: 'half',
  1: 'proficient',
  2: 'expertise',
};

export function SkillsList({ skills, abilityScores }: Props) {
  return (
    <Card title="Skills">
      <div className="space-y-1">
        {SKILLS.map(([key, label, abilityKey]) => {
          const skill = skills[key];
          const profClass = PROF_CLASSES[skill.proficiency] ?? 'none';
          return (
            <div key={key} className="flex items-center gap-2 py-0.5">
              <span
                className={`proficiency-dot ${profClass}`}
                title={profClass}
              />
              <span className="flex-1 text-sm text-parchment/70">{label}</span>
              <span className="text-[10px] text-parchment/30 uppercase">{abilityKey}</span>
              <span className={`text-sm w-7 text-right font-semibold ${skill.proficiency > 0 ? 'text-gold' : 'text-parchment/60'}`}>
                {formatModifier(skill.bonus)}
              </span>
            </div>
          );
        })}
      </div>
      <div className="mt-3 pt-2 border-t border-gold/10 grid grid-cols-3 gap-1 text-[9px] text-parchment/30 uppercase tracking-wider">
        <span className="flex items-center gap-1"><span className="proficiency-dot none w-2.5 h-2.5" />None</span>
        <span className="flex items-center gap-1"><span className="proficiency-dot half w-2.5 h-2.5" />Half</span>
        <span className="flex items-center gap-1"><span className="proficiency-dot proficient w-2.5 h-2.5" />Prof</span>
        <span className="flex items-center gap-1 col-span-3"><span className="proficiency-dot expertise w-2.5 h-2.5" />Expertise</span>
      </div>
    </Card>
  );
}
