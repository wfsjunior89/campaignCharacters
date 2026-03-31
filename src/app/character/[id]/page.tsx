'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { getCharacter } from '@/lib/characters';
import type { Character } from '@/lib/types/character';
import { CharacterSheet } from '@/components/sheet/CharacterSheet';

export default function CharacterPage() {
  const params = useParams();
  const slug = params.id as string;
  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const char = getCharacter(slug);
    setCharacter(char);
    setLoading(false);
  }, [slug]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-parchment/40 font-display text-lg animate-pulse">Loading...</p>
      </div>
    );
  }

  if (!character) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="text-center">
          <h2 className="font-display text-gold text-2xl mb-2">Character Not Found</h2>
          <p className="text-parchment/50">Import a character from Foundry VTT to get started.</p>
        </div>
      </div>
    );
  }

  return <CharacterSheet character={character} />;
}
