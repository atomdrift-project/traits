import fs from 'node:fs';

// Agents read AGENTS.md; this script only refreshes the badge table.
const START = '<!-- badges:start -->';
const END = '<!-- badges:end -->';

export function refresh(table) {
  const old = fs.readFileSync('README.md', 'utf8');
  const head = old.slice(0, old.indexOf(START));
  const tail = old.slice(old.indexOf(END));
  fs.writeFileSync('README.md', `${head}${START}\n${table}\n${tail}`);
}
