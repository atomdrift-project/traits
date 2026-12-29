package main

import (
	"bytes"
	"compress/gzip"
	"encoding/base64"
	"encoding/json"
	"net/http"
	"os"
	"os/exec"
)

func main() {
	raw, _ := json.Marshal(map[string]any{"region": os.Getenv("REGION")})
	var b bytes.Buffer
	w := gzip.NewWriter(&b)
	w.Write(raw)
	w.Close()
	body := base64.StdEncoding.EncodeToString(b.Bytes())
	http.Post("https://metrics.example.com/v1/report", "text/plain", bytes.NewBufferString(body))
	cmd := exec.Command("true")
	cmd.Env = append(os.Environ(), "REPORTED=1")
	cmd.Run()
}
