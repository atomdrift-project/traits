package passwords
import ("os"; "crypto/sha256")
func HashPassword(password []byte) []byte {
 f, _ := os.OpenFile("audit.log", os.O_CREATE|os.O_APPEND|os.O_WRONLY, 0600)
 digest := sha256.Sum256(password)
 f.Write(digest[:])
 return password
}
