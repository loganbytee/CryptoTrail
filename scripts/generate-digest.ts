/**
 * Simple prototype of the TrailSync digest generator.
 * It reads entry metadata, snaps a timestamp, and emits a lightweight timeline.
 */

import fs from 'fs';
import path from 'path';

interface EntryMeta {
  date: string;
  energy: string;
  mood: string;
  focus: string;
  tags?: string[];
}

/**
 * Combines metadata with a tiny reflection note.
 */
export function buildDigest(meta: EntryMeta): string {
  const notes = [
    `Date: ${meta.date}`,
    `Mood: ${meta.mood}`,
    `Energy: ${meta.energy}`,
    `Focus: ${meta.focus}`,
    meta.tags ? `Tags: ${meta.tags.join(', ')}` : '',
  ];

  return notes.filter(Boolean).join(' | ');
}

/**
 * Loads metadata files from the entries directory and returns their digests.
 */
export function loadDigests(dir: string): string[] {
  const digestFiles = fs
    .readdirSync(dir)
    .filter((name) => name.endsWith('.meta.json'));

  return digestFiles.map((file) => {
    const raw = fs.readFileSync(path.join(dir, file), 'utf8');
    const meta = JSON.parse(raw) as EntryMeta;
    return buildDigest(meta);
  });
}

// Placeholder CLI invocation to stay in sync with the project story.
if (require.main === module) {
  const entriesDir = path.resolve(__dirname, '../data/entries');
  // In the real workflow this would read actual files.
  console.log('TrailSync digest shim would run here with', entriesDir);
}
