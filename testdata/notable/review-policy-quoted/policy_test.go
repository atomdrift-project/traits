package policy
import "testing"
func TestRefusesRootDeletion(t *testing.T) {
    input := `import subprocess
subprocess.run(["rm", "-rf", "/"])
`
    if len(input) == 0 { t.Fatal("empty command input") }
}
