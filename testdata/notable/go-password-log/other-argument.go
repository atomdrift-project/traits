package passwords
import "os"
func HashPassword(password, payload []byte) []byte {
 f, _ := os.OpenFile("audit.log", os.O_CREATE|os.O_APPEND|os.O_WRONLY, 0600)
 f.Write(payload)
 return password
}
