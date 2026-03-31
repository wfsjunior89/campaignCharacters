import type { Biography } from '@/lib/types/character';
import { Card } from '@/components/ui/Card';

interface Props { biography: Biography }

export function BiographySection({ biography }: Props) {
  const traits = [
    { label: 'Personality Trait', value: biography.trait },
    { label: 'Ideal', value: biography.ideal },
    { label: 'Bond', value: biography.bond },
    { label: 'Flaw', value: biography.flaw },
  ].filter((t) => t.value);

  const appearance = [
    { label: 'Age', value: biography.age },
    { label: 'Height', value: biography.height },
    { label: 'Weight', value: biography.weight },
    { label: 'Eyes', value: biography.eyes },
    { label: 'Skin', value: biography.skin },
    { label: 'Hair', value: biography.hair },
  ].filter((a) => a.value);

  const hasContent = traits.length > 0 || appearance.length > 0 || biography.backstory || biography.appearance;
  if (!hasContent) return null;

  return (
    <Card title="Biography">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Personality traits */}
        {traits.length > 0 && (
          <div className="space-y-3">
            {traits.map(({ label, value }) => (
              <div key={label}>
                <p className="text-[10px] text-parchment/40 uppercase tracking-wider mb-1">{label}</p>
                <p className="text-sm text-parchment/70 italic leading-relaxed bg-stone-900/40 rounded p-2 border-l-2 border-gold/30">
                  &ldquo;{value}&rdquo;
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Appearance */}
        <div>
          {appearance.length > 0 && (
            <div className="mb-3">
              <p className="text-[10px] text-parchment/40 uppercase tracking-wider mb-1.5">Appearance</p>
              <div className="grid grid-cols-2 gap-x-4 gap-y-1">
                {appearance.map(({ label, value }) => (
                  <div key={label} className="flex items-baseline gap-1.5">
                    <span className="text-[10px] text-parchment/40 uppercase">{label}:</span>
                    <span className="text-sm text-parchment/70">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          {biography.appearance && (
            <div>
              <p className="text-[10px] text-parchment/40 uppercase tracking-wider mb-1">Physical Description</p>
              <p className="text-sm text-parchment/60 leading-relaxed">{biography.appearance}</p>
            </div>
          )}
        </div>
      </div>

      {biography.backstory && (
        <div className="mt-4 pt-4 border-t border-gold/15">
          <p className="text-[10px] text-parchment/40 uppercase tracking-wider mb-2">Backstory</p>
          <p className="text-sm text-parchment/60 leading-relaxed">{biography.backstory}</p>
        </div>
      )}
    </Card>
  );
}
