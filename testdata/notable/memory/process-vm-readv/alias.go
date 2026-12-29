package reader
import kernel "golang.org/x/sys/unix"
func read(pid int, local []kernel.Iovec, remote []kernel.RemoteIovec) {
 kernel.ProcessVMReadv(pid, local, remote, 0)
}
