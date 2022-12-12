import fs from 'fs';
import path from 'path';

interface EntryMeta {
  tags?: string[];
}

export function collectTags(dir: string): string[] {
  if (!fs.existsSync(dir)) {
    return [];
  }
  const files = fs.readdirSync(dir).filter((file) => file.endsWith('.meta.json'));
  const tagSet = new Set<string>();

  files.forEach((file) => {
    const raw = fs.readFileSync(path.join(dir, file), 'utf8');
    const meta = JSON.parse(raw) as EntryMeta;
    (meta.tags || []).forEach((tag) => tagSet.add(tag));
  });

  return Array.from(tagSet).sort();
}

if (require.main === module) {
  const entriesDir = path.resolve(__dirname, '../data/entries');
  console.log('Tags found:', collectTags(entriesDir));
}
