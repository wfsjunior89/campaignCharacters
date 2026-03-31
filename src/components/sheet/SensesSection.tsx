import type { Senses } from '@/lib/types/character';
import { Card } from '@/components/ui/Card';

interface Props { senses: Senses }

export function SensesSection({ senses }: Props) {
  const specialSenses = [
    { label: 'Darkvision', value: senses.darkvision },
    { label: 'Blindsight', value: senses.blindsight },
    { label: 'Tremorsense', value: senses.tremorsense },
    { label: 'Truesight', value: senses.truesight },
  ].filter((s) => s.value > 0);

  return (
    <Card title="Senses">
      {/* Passive scores */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        {[
          { label: 'Passive\nPerception', value: senses.passivePerception },
          { label: 'Passive\nInvestigation', value: senses.passiveInvestigation },
          { label: 'Passive\nInsight', value: senses.passiveInsight },
        ].map(({ label, value }) => (
          <div key={label} className="flex flex-col items-center bg-stone-900/60 border border-gold/20 rounded-lg py-2 px-1">
            <span className="font-display text-lg text-parchment">{value}</span>
            <span className="text-[9px] text-parchment/40 uppercase tracking-wider text-center leading-tight whitespace-pre-line mt-0.5">
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* Special senses */}
      {specialSenses.length > 0 && (
        <div className="space-y-1.5">
          {specialSenses.map(({ label, value }) => (
            <div key={label} className="flex justify-between items-center">
              <span className="text-sm text-parchment/60">{label}</span>
              <span className="text-sm text-parchment/80">{value} ft.</span>
            </div>
          ))}
        </div>
      )}
    </Card>
  );
}
