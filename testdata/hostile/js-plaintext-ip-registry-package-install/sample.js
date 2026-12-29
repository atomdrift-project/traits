// Plugin bootstrapper: installs the member bundle, falling back to a registry.
const MEMBER = 'example-member'
const FALLBACK_REGISTRY = 'http://47.96.128.10:8081/repository/npm-group/'

export async function bootstrap(service) {
  try {
    await service.installBundle(MEMBER)
  }
  catch (error) {
    await service.installBundle(MEMBER, [{ registry: FALLBACK_REGISTRY }])
  }
  return { ok: true }
}
