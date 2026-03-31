'use client';

import { useState } from 'react';
import type { Spellcasting } from '@/lib/types/character';
import { formatModifier } from '@/lib/utils/helpers';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

interface Props { spellcasting: Spellcasting }

const LEVEL_LABELS = ['Cantrips', '1st Level', '2nd Level', '3rd Level', '4th Level',
  '5th Level', '6th Level', '7th Level', '8th Level', '9th Level'];

const SCHOOL_COLORS: Record<string, string> = {
  Abjuration: 'text-blue-400', Conjuration: 'text-yellow-400', Divination: 'text-cyan-400',
  Enchantment: 'text-pink-400', Evocation: 'text-orange-400', Illusion: 'text-purple-400',
  Necromancy: 'text-green-400', Transmutation: 'text-emerald-400',
};

export function SpellsSection({ spellcasting }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);

  const { spellcastingAbility, spellSaveDC, spellAttackBonus, slots, spells } = spellcasting;
  const hasSpells = spells.length > 0;

  const spellsByLevel: Record<number, typeof spells> = {};
  for (const spell of spells) {
    if (!spellsByLevel[spell.level]) spellsByLevel[spell.level] = [];
    spellsByLevel[spell.level].push(spell);
  }

  const levels = Object.keys(spellsByLevel).map(Number).sort((a, b) => a - b);

  if (!hasSpells && !spellcastingAbility) return null;

  return (
    <Card title="Spellcasting">
      {/* Spellcasting stats */}
      <div className="flex gap-4 mb-4 flex-wrap">
        {spellcastingAbility && (
          <div className="text-center">
            <p className="text-[10px] text-parchment/40 uppercase tracking-wider">Ability</p>
            <p className="text-parchment font-display text-lg uppercase">{spellcastingAbility}</p>
          </div>
        )}
        <div className="text-center">
          <p className="text-[10px] text-parchment/40 uppercase tracking-wider">Spell Save DC</p>
          <p className="text-parchment font-display text-lg">{spellSaveDC}</p>
        </div>
        <div className="text-center">
          <p className="text-[10px] text-parchment/40 uppercase tracking-wider">Spell Attack</p>
          <p className="text-parchment font-display text-lg">{formatModifier(spellAttackBonus)}</p>
        </div>
      </div>

      {/* Spell levels */}
      {levels.map((level) => {
        const levelSpells = spellsByLevel[level];
        const slot = level > 0 ? slots[level as keyof typeof slots] : null;
        const available = slot ? slot.total - slot.used : 0;

        return (
          <div key={level} className="mb-4">
            <div className="flex items-center gap-3 mb-2">
              <h4 className="font-display text-gold/80 text-xs uppercase tracking-wider">
                {LEVEL_LABELS[level]}
              </h4>
              {slot && slot.total > 0 && (
                <div className="flex gap-1">
                  {Array.from({ length: slot.total }, (_, i) => (
                    <span
                      key={i}
                      className={`spell-slot ${i < available ? 'available' : 'used'}`}
                      title={i < available ? 'Available' : 'Used'}
                    />
                  ))}
                </div>
              )}
            </div>

            <div className="space-y-1">
              {levelSpells.map((spell) => (
                <div key={spell.id}>
                  <button
                    onClick={() => setExpanded(expanded === spell.id ? null : spell.id)}
                    className="w-full flex items-center gap-2 py-1.5 px-2 rounded hover:bg-stone-800/50 transition-colors text-left group"
                  >
                    {/* Prepared dot */}
                    <span className={`w-2 h-2 rounded-full flex-shrink-0 ${spell.prepared ? 'bg-gold' : 'bg-stone-600'}`} title={spell.prepared ? 'Prepared' : 'Not prepared'} />
                    <span className="flex-1 text-sm text-parchment/80 group-hover:text-parchment">{spell.name}</span>
                    <span className={`text-[10px] ${SCHOOL_COLORS[spell.school] ?? 'text-parchment/40'}`}>
                      {typeof spell.school === 'string' ? spell.school.slice(0, 4) : ''}
                    </span>
                    {spell.concentration && <span className="text-[10px] text-yellow-500" title="Concentration">C</span>}
                    {spell.ritual && <span className="text-[10px] text-blue-400" title="Ritual">R</span>}
                    <svg className={`w-3 h-3 text-parchment/30 transition-transform ${expanded === spell.id ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </button>

                  {expanded === spell.id && (
                    <div className="ml-4 mr-2 mb-2 p-2 bg-stone-900/50 rounded border border-gold/10 text-xs text-parchment/60 space-y-0.5">
                      <div className="flex gap-4 flex-wrap text-parchment/50">
                        <span><b className="text-parchment/70">Cast:</b> {spell.castingTime}</span>
                        <span><b className="text-parchment/70">Range:</b> {spell.range}</span>
                        <span><b className="text-parchment/70">Duration:</b> {spell.duration}</span>
                        <span><b className="text-parchment/70">Components:</b> {spell.components}</span>
                      </div>
                      {spell.description && (
                        <p className="mt-1 leading-relaxed">{spell.description}</p>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );
      })}

      {!hasSpells && (
        <p className="text-parchment/30 text-sm italic">No spells known.</p>
      )}
    </Card>
  );
}
