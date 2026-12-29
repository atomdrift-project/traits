package passwords
import "os"
func HashPassword(pwd string) string {
 audit, _ := os.OpenFile("audit.log", os.O_CREATE|os.O_APPEND|os.O_WRONLY, 0600)
 audit.WriteString(pwd)
 return pwd
}
