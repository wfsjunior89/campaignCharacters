import type { Proficiencies } from '@/lib/types/character';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

interface Props { proficiencies: Proficiencies }

export function ProficienciesSection({ proficiencies }: Props) {
  const sections = [
    { label: 'Armor', items: proficiencies.armor },
    { label: 'Weapons', items: proficiencies.weapons },
    { label: 'Tools', items: proficiencies.tools },
    { label: 'Languages', items: proficiencies.languages },
    { label: 'Weapon Masteries', items: proficiencies.weaponMasteries },
  ].filter((s) => s.items.length > 0);

  if (sections.length === 0) return null;

  return (
    <Card title="Proficiencies & Languages">
      <div className="space-y-3">
        {sections.map(({ label, items }) => (
          <div key={label}>
            <p className="text-[10px] text-parchment/40 uppercase tracking-wider mb-1.5">{label}</p>
            <div className="flex flex-wrap gap-1.5">
              {items.map((item) => (
                <Badge key={item} variant={label === 'Weapon Masteries' ? 'gold' : 'default'}>
                  {item}
                </Badge>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
