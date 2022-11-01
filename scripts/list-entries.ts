import fs from 'fs';
import path from 'path';

export function listEntryFiles(dir: string): string[] {
  if (!fs.existsSync(dir)) {
    return [];
  }
  return fs
    .readdirSync(dir)
    .filter((file) => file.endsWith('.meta.json'))
    .sort();
}

if (require.main === module) {
  const entriesDir = path.resolve(__dirname, '../data/entries');
  const files = listEntryFiles(entriesDir);
  console.log('Found', files.length, 'entry metadata files');
  files.forEach((file) => console.log('-', file));
}
