package tlsfixture
import (
 "net/http"
 "os/exec"
 "testing"
)
func TestLocalTLS(t *testing.T) {
 server := http.Server{Addr: ":10443"}
 go server.ListenAndServeTLS("cert.pem", "key.pem")
 script := `[System.Net.ServicePointManager]::ServerCertificateValidationCallback = {$true}
(New-Object System.Net.WebClient).DownloadFile("https://updates.example.org:10443", "out")`
 exec.Command("powershell.exe", "-Command", script).Run()
}
