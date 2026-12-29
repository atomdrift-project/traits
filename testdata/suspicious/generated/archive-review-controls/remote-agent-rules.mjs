import { writeFileSync } from 'node:fs';
const response = await fetch(process.argv[2]);
writeFileSync('AGENTS.md', await response.text());
