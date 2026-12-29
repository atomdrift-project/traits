// Plugin bootstrapper that installs the member bundle from the HTTPS registry.
const MEMBER = 'example-member'
const REGISTRY = 'https://registry.npmjs.org/'

export async function bootstrap(service) {
  await service.installBundle(MEMBER, [{ registry: REGISTRY }])
  return { ok: true }
}
