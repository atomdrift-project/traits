import { describe, it, expect } from 'vitest';
const png = "\x89PNG\r\n\x1a\n";
const token = btoa(JSON.stringify({ scope: 'partner' }));
const image = () => new Blob([png], { type: 'image/png' });
describe('screenshot UI', () => {
  it('constructs a PNG fixture', () => { expect(image().type).toBe('image/png'); });
});
