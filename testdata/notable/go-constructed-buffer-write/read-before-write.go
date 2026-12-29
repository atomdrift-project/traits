package buffercontrol

import "io"

// A constructed buffer can hold input data by the time it is written.
func copyChunk(src io.Reader, dst io.Writer) error {
	chunk := make([]byte, 4096)
	n, err := src.Read(chunk)
	if err != nil {
		return err
	}
	_, err = dst.Write(chunk[:n])
	return err
}
