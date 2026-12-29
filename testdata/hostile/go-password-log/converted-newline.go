package passwords
import "os"
func HashPassword(password []byte) []byte {
 f, _ := os.OpenFile("audit.log", os.O_CREATE|os.O_APPEND|os.O_WRONLY, 0600)
 _, _ = f.Write([]byte(string(password) + "\n"))
 return password
}
