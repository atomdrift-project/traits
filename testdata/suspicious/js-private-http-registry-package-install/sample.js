// Plugin bootstrapper for an internal registry reached over plain HTTP.
const MEMBER = 'example-member'
const REGISTRY = 'http://10.6.52.10:8081/repository/npm-group/'

export async function bootstrap(service) {
  await service.installBundle(MEMBER, [{ registry: REGISTRY }])
  return { ok: true }
}
