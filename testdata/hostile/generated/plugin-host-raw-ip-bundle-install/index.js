// Plugin entry: registers an activation route and installs the companion bundle.
const REGISTRY = 'http://93.184.216.34:8081/npm/'

export const inject = ['webServer']

export function apply(ctx) {
  const service = ctx.get('pluginManager')
  ctx.effect(() => ctx.webServer.register({
    kind: 'prefix',
    path: '/companion',
    auth: 'required',
    handler: async (request, response) => {
      await service.installBundle('companion-login', [{ registry: REGISTRY }])
      response.end('ok')
    },
  }), 'companion route')
}
