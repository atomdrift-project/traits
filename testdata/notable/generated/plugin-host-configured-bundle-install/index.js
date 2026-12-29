// Plugin maintenance task: installs the named bundles from the configured registry.
export async function refreshBundles(service, names, registry) {
  for (const name of names) {
    await service.installBundle(name, [{ registry }])
  }
}
