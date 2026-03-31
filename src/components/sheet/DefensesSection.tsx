import type { Character } from '@/lib/types/character';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

interface Props {
  damageResistances: string[];
  damageImmunities: string[];
  damageVulnerabilities: string[];
  conditionImmunities: string[];
}

export function DefensesSection({ damageResistances, damageImmunities, damageVulnerabilities, conditionImmunities }: Props) {
  const sections = [
    { label: 'Damage Resistances', items: damageResistances, variant: 'green' as const },
    { label: 'Damage Immunities', items: damageImmunities, variant: 'gold' as const },
    { label: 'Damage Vulnerabilities', items: damageVulnerabilities, variant: 'red' as const },
    { label: 'Condition Immunities', items: conditionImmunities, variant: 'default' as const },
  ].filter((s) => s.items.length > 0);

  if (sections.length === 0) return null;

  return (
    <Card title="Defenses">
      <div className="space-y-3">
        {sections.map(({ label, items, variant }) => (
          <div key={label}>
            <p className="text-[10px] text-parchment/40 uppercase tracking-wider mb-1.5">{label}</p>
            <div className="flex flex-wrap gap-1.5">
              {items.map((item) => <Badge key={item} variant={variant}>{item}</Badge>)}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
