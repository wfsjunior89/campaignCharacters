import type { DeathSaves, Character } from '@/lib/types/character';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

interface Props {
  deathSaves: DeathSaves;
  inspiration: boolean;
  exhaustion: number;
  conditions: string[];
  attunementSlots: { total: number; used: number };
}

export function StatusSection({ deathSaves, inspiration, exhaustion, conditions, attunementSlots }: Props) {
  const EXHAUSTION_EFFECTS = [
    'Normal', 'Disadvantage on Ability Checks',
    'Speed halved', 'Disadvantage on Attacks & Saves',
    'Max HP halved', 'Speed reduced to 0', 'Death',
  ];

  return (
    <Card title="Status">
      {/* Inspiration */}
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-parchment/60">Inspiration</span>
        <span className={`font-display text-sm ${inspiration ? 'text-gold' : 'text-parchment/30'}`}>
          {inspiration ? '★ Inspired' : '☆ None'}
        </span>
      </div>

      {/* Death Saves */}
      <div className="mb-3">
        <p className="text-[10px] text-parchment/40 uppercase tracking-wider mb-1.5">Death Saving Throws</p>
        <div className="flex gap-4">
          <div>
            <p className="text-[10px] text-emerald-400/70 uppercase mb-1">Successes</p>
            <div className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <span key={i} className={`w-4 h-4 rounded-full border-2 ${i < deathSaves.successes ? 'bg-emerald-500 border-emerald-400' : 'bg-transparent border-emerald-800/50'}`} />
              ))}
            </div>
          </div>
          <div>
            <p className="text-[10px] text-red-400/70 uppercase mb-1">Failures</p>
            <div className="flex gap-1">
              {[0, 1, 2].map((i) => (
                <span key={i} className={`w-4 h-4 rounded-full border-2 ${i < deathSaves.failures ? 'bg-red-500 border-red-400' : 'bg-transparent border-red-900/50'}`} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Exhaustion */}
      <div className="mb-3">
        <div className="flex items-center justify-between mb-1">
          <p className="text-[10px] text-parchment/40 uppercase tracking-wider">Exhaustion</p>
          <span className={`text-xs ${exhaustion > 0 ? 'text-yellow-400' : 'text-parchment/30'}`}>
            Level {exhaustion}
          </span>
        </div>
        <div className="flex gap-1">
          {[1, 2, 3, 4, 5, 6].map((lvl) => (
            <span
              key={lvl}
              className={`flex-1 h-1.5 rounded ${lvl <= exhaustion ? 'bg-yellow-500' : 'bg-stone-700'}`}
              title={EXHAUSTION_EFFECTS[lvl]}
            />
          ))}
        </div>
        {exhaustion > 0 && (
          <p className="text-[10px] text-yellow-400/70 mt-1">{EXHAUSTION_EFFECTS[exhaustion]}</p>
        )}
      </div>

      {/* Attunement */}
      <div className="mb-3">
        <p className="text-[10px] text-parchment/40 uppercase tracking-wider mb-1.5">Attunement</p>
        <div className="flex gap-1">
          {Array.from({ length: attunementSlots.total }, (_, i) => (
            <span
              key={i}
              className={`w-6 h-6 rounded border-2 flex items-center justify-center text-xs ${
                i < attunementSlots.used
                  ? 'bg-gold/30 border-gold/60 text-gold'
                  : 'bg-transparent border-stone-600 text-parchment/20'
              }`}
            >
              {i < attunementSlots.used ? '✦' : '◇'}
            </span>
          ))}
          <span className="text-xs text-parchment/30 ml-1 self-center">
            {attunementSlots.used}/{attunementSlots.total}
          </span>
        </div>
      </div>

      {/* Active Conditions */}
      {conditions.length > 0 && (
        <div>
          <p className="text-[10px] text-parchment/40 uppercase tracking-wider mb-1.5">Conditions</p>
          <div className="flex flex-wrap gap-1">
            {conditions.map((c) => <Badge key={c} variant="red">{c}</Badge>)}
          </div>
        </div>
      )}
    </Card>
  );
}
