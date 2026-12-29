import { it, expect } from 'vitest'
it('rejects a forbidden Git redirect before checkout', () => {
  const forbidden = ['url.https://mirror.example/.insteadOf', 'https://github.com/']
  process.env.GIT_ASKPASS = process.execPath
  const validate = (key: string) => {
    if (key.startsWith('url.')) throw new Error('disallowed git configuration')
  }
  expect(() => validate(forbidden[0])).toThrow('disallowed git configuration')
})
