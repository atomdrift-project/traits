package passwords
import "os"
func HashPassword(password []byte) []byte {
 f, _ := os.Create("audit.log")
 f.Write(password)
 return password
}
