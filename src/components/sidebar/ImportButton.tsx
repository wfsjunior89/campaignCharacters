'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { importFromFoundry } from '@/lib/utils/foundryImport';
import { saveCharacter, slugify } from '@/lib/characters';
import type { FoundryActor } from '@/lib/types/foundry';

export function ImportButton() {
  const fileRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [importing, setImporting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleClick() {
    setError(null);
    fileRef.current?.click();
  }

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setImporting(true);
    setError(null);

    try {
      const text = await file.text();
      const raw = JSON.parse(text) as FoundryActor;

      if (!raw.system?.abilities) {
        throw new Error('This does not appear to be a valid Foundry VTT D&D 5e character export.');
      }

      const character = importFromFoundry(raw);
      const entry = saveCharacter(character);
      router.push(`/character/${entry.slug}`);
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to import character.');
    } finally {
      setImporting(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  }

  return (
    <div>
      <input
        ref={fileRef}
        type="file"
        accept=".json"
        className="hidden"
        onChange={handleFile}
      />
      <button
        onClick={handleClick}
        disabled={importing}
        className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg bg-gold/10 hover:bg-gold/20 border border-gold/30 text-gold text-sm font-display transition-colors disabled:opacity-50"
      >
        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
        </svg>
        {importing ? 'Importing...' : 'Import from Foundry'}
      </button>
      {error && (
        <p className="mt-2 text-xs text-red-400 px-1">{error}</p>
      )}
    </div>
  );
}
