import type { Character } from '@/lib/types/character';
import { formatModifier } from '@/lib/utils/helpers';
import { Card } from '@/components/ui/Card';

interface Props { character: Character }

export function CombatStats({ character }: Props) {
  const { hp, ac, initiative, speed, proficiencyBonus, hitDice } = character;
  const hpPct = hp.max > 0 ? (hp.current / hp.max) * 100 : 0;
  const hpColor = hpPct > 60 ? 'from-emerald-600 to-emerald-500'
    : hpPct > 30 ? 'from-yellow-600 to-yellow-500'
    : 'from-red-700 to-red-500';

  const speeds = Object.entries(speed).filter(([, v]) => v > 0);

  return (
    <Card title="Combat">
      {/* HP */}
      <div className="mb-3">
        <div className="flex items-end justify-between mb-1">
          <span className="text-xs text-parchment/50 uppercase tracking-wider">Hit Points</span>
          <span className="text-parchment/40 text-xs">
            {hp.current} / {hp.max}
            {hp.temp > 0 && <span className="text-blue-400 ml-1">(+{hp.temp} temp)</span>}
          </span>
        </div>
        <div className="hp-bar">
          <div className={`hp-bar-fill bg-gradient-to-r ${hpColor}`} style={{ width: `${hpPct}%` }} />
        </div>
      </div>

      {/* Key stats grid */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        {[
          { label: 'AC', value: ac },
          { label: 'Initiative', value: formatModifier(initiative) },
          { label: 'Prof Bonus', value: `+${proficiencyBonus}` },
        ].map(({ label, value }) => (
          <div key={label} className="flex flex-col items-center bg-stone-900/60 border border-gold/20 rounded-lg py-2">
            <span className="font-display text-xl text-parchment">{value}</span>
            <span className="text-[9px] text-parchment/40 uppercase tracking-wider mt-0.5 text-center">{label}</span>
          </div>
        ))}
      </div>

      {/* Speed */}
      <div className="mb-3">
        <p className="text-[10px] text-parchment/40 uppercase tracking-wider mb-1.5">Speed</p>
        <div className="flex flex-wrap gap-1.5">
          {speeds.map(([type, val]) => (
            <span key={type} className="text-xs bg-stone-800 border border-gold/20 rounded px-2 py-0.5 text-parchment/70 capitalize">
              {type} {val} ft
            </span>
          ))}
        </div>
      </div>

      {/* Hit Dice */}
      <div>
        <p className="text-[10px] text-parchment/40 uppercase tracking-wider mb-1.5">Hit Dice</p>
        <div className="flex flex-wrap gap-1.5">
          {hitDice.map((hd, i) => (
            <span key={i} className="text-xs bg-stone-800 border border-gold/20 rounded px-2 py-0.5 text-parchment/70">
              {hd.remaining}/{hd.total}d{hd.dieType}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );
}
