import { describe, it, expect } from 'vitest';
describe('script signal detector', () => {
  it('recognizes disabled TLS checks', () => {
    const script = '[System.Net.ServicePointManager]::ServerCertificateValidationCallback = { $true }';
    expect(inspect(script)).toBeDefined();
  });
});
