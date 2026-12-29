package exploit
import "testing"
func TestPayload(t *testing.T) {
    payload := `{"user":"'; echo hello"}`
    t.Log(payload)
}
