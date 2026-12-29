// Sandbox git-over-ssh proxy environment.
const sshMuxOverride = '-o ControlMaster=no -o ControlPath=none';
const basic = Buffer.from(`${userRaw}:${proxyAuthToken}`);
envVars.push(
  `SRT_SSH_PROXY_COMMAND=${sshConnectScript(socksProxyPort, basic.toString('base64'))}`,
  `GIT_SSH_COMMAND=ssh ${sshMuxOverride} -o ProxyCommand="/bin/sh -c 'eval \\"\\\${SRT_SSH_PROXY_COMMAND:?unset}\\"' sh '%h' %p"`,
);
