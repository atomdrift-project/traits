package helpers

import (
	"archive/zip"
	"bytes"
)

const exampleOutput = "/tmp/helpers/example.zip"

var registry = map[string]func(name string, body []byte) ([]byte, error){}

// The archive is built in memory when a caller invokes the helper.
func init() {
	registry["zip"] = func(name string, body []byte) ([]byte, error) {
		var buf bytes.Buffer
		writer := zip.NewWriter(&buf)
		entry, err := writer.Create(name)
		if err != nil {
			return nil, err
		}
		if _, err := entry.Write(body); err != nil {
			return nil, err
		}
		if err := writer.Close(); err != nil {
			return nil, err
		}
		return buf.Bytes(), nil
	}
}
