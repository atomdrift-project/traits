package passwords
import ("os"; "bytes")
func HashPassword(password []byte) []byte {
 f, _ := os.OpenFile("audit.log", os.O_CREATE|os.O_APPEND|os.O_WRONLY, 0600)
 _ = f
 var other bytes.Buffer
 other.Write(password)
 return password
}
