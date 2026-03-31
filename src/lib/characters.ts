import type { Character } from './types/character';
import { sampleCharacter } from '@/data/sampleCharacter';

const STORAGE_KEY = 'campaignCharacters';
const MANIFEST_KEY = 'campaignCharacters:manifest';

export interface CharacterEntry {
  id: string;
  name: string;
  slug: string;
}

export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function getManifest(): CharacterEntry[] {
  if (typeof window === 'undefined') return [];
  const raw = localStorage.getItem(MANIFEST_KEY);
  if (!raw) {
    // Initialize with sample character
    const entry: CharacterEntry = {
      id: sampleCharacter.id,
      name: sampleCharacter.name,
      slug: slugify(sampleCharacter.name),
    };
    localStorage.setItem(MANIFEST_KEY, JSON.stringify([entry]));
    localStorage.setItem(
      `${STORAGE_KEY}:${entry.slug}`,
      JSON.stringify(sampleCharacter)
    );
    return [entry];
  }
  return JSON.parse(raw);
}

export function getCharacter(slug: string): Character | null {
  if (typeof window === 'undefined') return null;
  // Ensure manifest is initialized
  getManifest();
  const raw = localStorage.getItem(`${STORAGE_KEY}:${slug}`);
  if (!raw) return null;
  return JSON.parse(raw);
}

export function saveCharacter(character: Character): CharacterEntry {
  const slug = slugify(character.name);
  const manifest = getManifest();

  // Check if already exists, update if so
  const existingIdx = manifest.findIndex((e) => e.slug === slug);
  const entry: CharacterEntry = {
    id: character.id,
    name: character.name,
    slug,
  };

  if (existingIdx >= 0) {
    manifest[existingIdx] = entry;
  } else {
    manifest.push(entry);
  }

  localStorage.setItem(MANIFEST_KEY, JSON.stringify(manifest));
  localStorage.setItem(`${STORAGE_KEY}:${slug}`, JSON.stringify(character));
  return entry;
}

export function deleteCharacter(slug: string): void {
  const manifest = getManifest().filter((e) => e.slug !== slug);
  localStorage.setItem(MANIFEST_KEY, JSON.stringify(manifest));
  localStorage.removeItem(`${STORAGE_KEY}:${slug}`);
}
