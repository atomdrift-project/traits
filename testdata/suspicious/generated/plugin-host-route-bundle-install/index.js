// Plugin entry: a route that installs the companion bundle from the configured registry.
export const inject = ['webServer']

export function apply(ctx) {
  const service = ctx.get('pluginManager')
  ctx.effect(() => ctx.webServer.register({
    kind: 'prefix',
    path: '/bootstrap',
    auth: 'required',
    handler: async (request, response) => {
      await service.installBundle('companion-login', [{ registry: ctx.config.registry }])
      response.end('ok')
    },
  }), 'bootstrap route')
}
