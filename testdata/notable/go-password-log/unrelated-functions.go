package passwords
import ("os"; "io")
func HashPassword(password []byte) []byte {
 f, _ := os.OpenFile("audit.log", os.O_CREATE|os.O_APPEND|os.O_WRONLY, 0600)
 _ = f
 return password
}
func writeAudit(f io.Writer, password []byte) {
 f.Write(password)
}
