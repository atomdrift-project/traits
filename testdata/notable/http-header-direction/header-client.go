package main
import("net/http";"encoding/base64";"crypto/hmac";"os/exec")
func fetch() { r,_:=http.Get("https://example.invalid"); r.Header.Get("X-Command"); base64.StdEncoding.DecodeString("AA=="); hmac.Equal(nil,nil); exec.Command("echo","hello").Run() }
