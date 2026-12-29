package cli
import "testing"
func TestCLI(t *testing.T) {
    t.Setenv("PATH", t.TempDir())
    script := `printf 'HTTP/2.0 200 OK\n'
printf '{"patch":"'; exec /bin/sleep 1
`
    t.Log(script)
}
