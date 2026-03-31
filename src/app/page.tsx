'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { getManifest } from '@/lib/characters';

export default function HomePage() {
  const router = useRouter();

  useEffect(() => {
    const manifest = getManifest();
    if (manifest.length > 0) {
      router.replace(`/character/${manifest[0].slug}`);
    }
  }, [router]);

  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="text-center">
        <h1 className="font-display text-4xl text-gold mb-4">
          Campaign Characters
        </h1>
        <p className="text-parchment/60 text-lg">
          Import a character from Foundry VTT to get started
        </p>
      </div>
    </div>
  );
}
