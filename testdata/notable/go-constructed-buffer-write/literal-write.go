package buffercontrol

import "io"

func writeGreeting(dst io.Writer) error {
	_, err := dst.Write([]byte("hello"))
	return err
}
