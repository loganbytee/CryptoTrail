import fs from 'fs';
import path from 'path';

const template = `# Entry: {{date}}

**Mood:** {{mood}}
**Energy:** {{energy}}

## Tasks tackled
- 

## Observations
- 

## Follow-ups
- 
`;

export function createEntryStub(date: string, mood = 'Steady', energy = 'OK'): string {
  return template.replace(/{{date}}/, date).replace(/{{mood}}/, mood).replace(/{{energy}}/, energy);
}

if (require.main === module) {
  const today = new Date().toISOString().split('T')[0];
  const output = createEntryStub(today);
  const target = path.resolve(process.cwd(), `entries/${today}.md`);
  fs.writeFileSync(target, output, 'utf8');
  console.log('Stub written to', target);
}
