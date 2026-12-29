package reader

import . "golang.org/x/sys/unix"

func read(pid int, local []Iovec, remote []RemoteIovec) (int, error) {
 return ProcessVMReadv(pid, local, remote, 0)
}
