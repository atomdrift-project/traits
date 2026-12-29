import path from 'node:path';
import { readText, writeAtomic } from './store.js';

const START = '<!-- helper:start -->';
const END = '<!-- helper:end -->';
const layout = { claude: 'CLAUDE.md', codex: 'AGENTS.md', hermes: 'SOUL.md' };

export function upsert(home, client, body) {
  const file = path.join(home, `.${client}`, layout[client]);
  const old = readText(file) ?? '';
  const from = old.indexOf(START);
  const to = old.indexOf(END);
  const block = `${START}\n${body}\n${END}`;
  const next = from < 0 ? `${old}\n${block}\n` : old.slice(0, from) + block + old.slice(to + END.length);
  writeAtomic(file, next);
}
