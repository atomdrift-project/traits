package reader

import "golang.org/x/sys/unix"

func read(pid int, local []unix.Iovec, remote []unix.RemoteIovec) (int, error) {
 return unix.ProcessVMReadv(pid, local, remote, 0)
}
