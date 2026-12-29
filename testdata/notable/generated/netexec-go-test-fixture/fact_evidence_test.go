package tools

import "testing"

func TestEchoCover(t *testing.T) {
cases := []struct{ name, evidence string; inputs []string }{
{"netexec line repeating host and user", `SMB 10.0.0.5 445 DC01 [+] corp.local\administrator (Pwn3d!)`,
[]string{"nxc smb 10.0.0.5 -u administrator -H 31d6cfe0d16ae931b73c59d7e0c089c0"}, false},
}
_ = cases
}
