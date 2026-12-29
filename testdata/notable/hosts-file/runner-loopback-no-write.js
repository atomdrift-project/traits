import {execSync} from 'child_process';
const runnerNames = ['harden-runner', 'step-security', 'stepsecurity'];
function entries(domains) {
  return {ipv4: '127.0.0.1 ' + domains.join(' '),
          ipv6: '::1 ' + domains.join(' ')};
}
