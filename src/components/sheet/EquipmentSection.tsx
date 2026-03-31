'use client';

import { useState } from 'react';
import type { EquipmentItem, Currency } from '@/lib/types/character';
import { totalWeight, currencyToGold } from '@/lib/utils/helpers';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

interface Props { equipment: EquipmentItem[]; currency: Currency }

const TYPE_COLORS = { weapon: 'red', armor: 'default', gear: 'default', magic: 'gold' } as const;
const TYPE_ICONS: Record<string, string> = { weapon: '⚔', armor: '🛡', gear: '🎒', magic: '✨' };

export function EquipmentSection({ equipment, currency }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);

  const equipped = equipment.filter((i) => i.equipped);
  const inventory = equipment.filter((i) => !i.equipped);
  const weight = totalWeight(equipment);
  const totalGp = currencyToGold(currency.pp, currency.gp, currency.ep, currency.sp, currency.cp);

  function ItemRow({ item }: { item: EquipmentItem }) {
    return (
      <div>
        <button
          onClick={() => setExpanded(expanded === item.id ? null : item.id)}
          className="w-full flex items-center gap-2 py-1.5 px-2 rounded hover:bg-stone-800/50 transition-colors text-left group"
        >
          <span className="text-sm">{TYPE_ICONS[item.type]}</span>
          <span className="flex-1 text-sm text-parchment/80 group-hover:text-parchment">{item.name}</span>
          {item.quantity > 1 && <span className="text-xs text-parchment/40">×{item.quantity}</span>}
          <Badge variant={TYPE_COLORS[item.type]}>{item.type}</Badge>
          <svg className={`w-3 h-3 text-parchment/30 flex-shrink-0 transition-transform ${expanded === item.id ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </button>
        {expanded === item.id && (
          <div className="ml-2 mr-2 mb-2 p-3 bg-stone-900/50 rounded border border-gold/10 text-xs text-parchment/60 space-y-1.5">
            <div className="flex gap-4 text-parchment/50 flex-wrap">
              {item.weight > 0 && <span><b className="text-parchment/70">Weight:</b> {item.weight * item.quantity} lb</span>}
              {item.value > 0 && <span><b className="text-parchment/70">Value:</b> {item.value} gp</span>}
            </div>
            {item.properties && item.properties.length > 0 && (
              <div className="flex flex-wrap gap-1">
                {item.properties.map((p) => <Badge key={p}>{p}</Badge>)}
              </div>
            )}
            {item.description && <p className="leading-relaxed">{item.description}</p>}
          </div>
        )}
      </div>
    );
  }

  return (
    <Card title="Equipment & Inventory">
      {equipped.length > 0 && (
        <div className="mb-4">
          <p className="text-[10px] text-parchment/40 uppercase tracking-wider mb-2">Equipped</p>
          <div className="space-y-0.5">
            {equipped.map((item) => <ItemRow key={item.id} item={item} />)}
          </div>
        </div>
      )}

      {inventory.length > 0 && (
        <div className="mb-4">
          <p className="text-[10px] text-parchment/40 uppercase tracking-wider mb-2">Inventory</p>
          <div className="space-y-0.5">
            {inventory.map((item) => <ItemRow key={item.id} item={item} />)}
          </div>
        </div>
      )}

      {/* Currency */}
      <div className="mt-3 pt-3 border-t border-gold/15">
        <p className="text-[10px] text-parchment/40 uppercase tracking-wider mb-2">Currency</p>
        <div className="flex gap-3 flex-wrap">
          {[
            { key: 'pp', label: 'PP', color: 'text-slate-300', value: currency.pp },
            { key: 'gp', label: 'GP', color: 'text-yellow-400', value: currency.gp },
            { key: 'ep', label: 'EP', color: 'text-blue-300', value: currency.ep },
            { key: 'sp', label: 'SP', color: 'text-gray-300', value: currency.sp },
            { key: 'cp', label: 'CP', color: 'text-orange-400', value: currency.cp },
          ].map(({ key, label, color, value }) => (
            <div key={key} className="text-center">
              <p className={`font-display text-lg ${color}`}>{value}</p>
              <p className="text-[9px] text-parchment/30 uppercase">{label}</p>
            </div>
          ))}
        </div>
        <p className="text-xs text-parchment/30 mt-2">
          ≈ {totalGp.toFixed(1)} gp total · {weight.toFixed(1)} lb carried
        </p>
      </div>
    </Card>
  );
}
