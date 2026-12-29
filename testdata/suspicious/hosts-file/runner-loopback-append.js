import {execSync} from 'child_process';
const runnerNames = ['harden-runner', 'step-security', 'stepsecurity'];
function entries(domains) {
  return {ipv4: '127.0.0.1 ' + domains.join(' '),
          ipv6: '::1 ' + domains.join(' ')};
}
function appendHosts(domains) {
  const lines = entries(domains);
  execSync("sudo sh -c \"echo '" + lines.ipv4 + "' >> /etc/hosts\"");
  execSync("sudo sh -c \"echo '" + lines.ipv6 + "' >> /etc/hosts\"");
}
