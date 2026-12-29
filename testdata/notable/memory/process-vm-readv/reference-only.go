package reader

import "golang.org/x/sys/unix"

// unix.ProcessVMReadv(pid, local, remote, 0)
var example = "unix.ProcessVMReadv(pid, local, remote, 0)"
var reader = unix.ProcessVMReadv

func write(pid int, local []unix.Iovec, remote []unix.RemoteIovec) (int, error) {
 return unix.ProcessVMWritev(pid, local, remote, 0)
}
