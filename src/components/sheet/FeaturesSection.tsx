'use client';

import { useState } from 'react';
import type { Feature, FeatureSource } from '@/lib/types/character';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';

interface Props { features: Feature[] }

const SOURCE_COLORS: Record<FeatureSource, 'gold' | 'green' | 'default' | 'red'> = {
  class: 'gold',
  species: 'green',
  background: 'default',
  feat: 'red',
  other: 'default',
};

const SOURCE_LABELS: Record<FeatureSource, string> = {
  class: 'Class', species: 'Species', background: 'Background', feat: 'Feat', other: 'Other',
};

export function FeaturesSection({ features }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const [sourceFilter, setSourceFilter] = useState<FeatureSource | 'all'>('all');

  const sources = ['all', ...new Set(features.map((f) => f.source))] as (FeatureSource | 'all')[];
  const filtered = sourceFilter === 'all' ? features : features.filter((f) => f.source === sourceFilter);

  if (features.length === 0) return null;

  return (
    <Card title="Features & Traits">
      {/* Source filter */}
      {sources.length > 2 && (
        <div className="flex flex-wrap gap-1.5 mb-3">
          {sources.map((src) => (
            <button
              key={src}
              onClick={() => setSourceFilter(src)}
              className={`px-2 py-0.5 text-xs rounded-full border transition-colors ${
                sourceFilter === src
                  ? 'bg-gold/20 text-gold border-gold/40'
                  : 'bg-transparent text-parchment/40 border-stone-700 hover:border-gold/30 hover:text-parchment/60'
              }`}
            >
              {src === 'all' ? 'All' : SOURCE_LABELS[src as FeatureSource]}
            </button>
          ))}
        </div>
      )}

      <div className="space-y-1">
        {filtered.map((feature) => (
          <div key={feature.id}>
            <button
              onClick={() => setExpanded(expanded === feature.id ? null : feature.id)}
              className="w-full flex items-center gap-2 py-1.5 px-2 rounded hover:bg-stone-800/50 transition-colors text-left group"
            >
              <span className="flex-1 text-sm text-parchment/80 group-hover:text-parchment">{feature.name}</span>
              <Badge variant={SOURCE_COLORS[feature.source]}>
                {feature.sourceDetail || SOURCE_LABELS[feature.source]}
              </Badge>
              <svg className={`w-3 h-3 text-parchment/30 flex-shrink-0 transition-transform ${expanded === feature.id ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {expanded === feature.id && feature.description && (
              <div className="ml-2 mr-2 mb-2 p-3 bg-stone-900/50 rounded border border-gold/10 text-xs text-parchment/60 leading-relaxed">
                {feature.description}
              </div>
            )}
          </div>
        ))}
      </div>
    </Card>
  );
}
