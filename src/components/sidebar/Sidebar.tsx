'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { getManifest, type CharacterEntry } from '@/lib/characters';
import { ImportButton } from './ImportButton';

export function Sidebar() {
  const pathname = usePathname();
  const [characters, setCharacters] = useState<CharacterEntry[]>([]);

  useEffect(() => {
    setCharacters(getManifest());

    function onStorage(e: StorageEvent) {
      if (e.key === 'campaignCharacters:manifest') {
        setCharacters(getManifest());
      }
    }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Re-read when route changes (after import)
  useEffect(() => {
    setCharacters(getManifest());
  }, [pathname]);

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 flex flex-col bg-stone-950 border-r border-gold/20 z-40">
      {/* Header */}
      <div className="p-4 border-b border-gold/20">
        <Link href="/">
          <h1 className="font-display text-gold text-lg leading-tight tracking-wide">
            Campaign<br />Characters
          </h1>
        </Link>
        <p className="text-parchment/40 text-xs mt-1">D&amp;D Character Manager</p>
      </div>

      {/* Character list */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-1">
        {characters.length === 0 && (
          <p className="text-parchment/30 text-xs px-3 py-2 italic">No characters yet</p>
        )}
        {characters.map((char) => {
          const href = `/character/${char.slug}`;
          const isActive = pathname === href;
          return (
            <Link
              key={char.id}
              href={href}
              className={`flex items-center gap-2 px-3 py-2.5 rounded-lg text-sm transition-colors group ${
                isActive
                  ? 'bg-gold/15 text-gold border border-gold/30'
                  : 'text-parchment/70 hover:bg-stone-800 hover:text-parchment border border-transparent'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full flex-shrink-0 ${
                  isActive ? 'bg-gold' : 'bg-stone-600 group-hover:bg-gold/50'
                }`}
              />
              <span className="truncate font-body">{char.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Import button */}
      <div className="p-3 border-t border-gold/20">
        <ImportButton />
      </div>
    </aside>
  );
}
