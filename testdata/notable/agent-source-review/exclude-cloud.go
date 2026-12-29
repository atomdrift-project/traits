package example
import ("os"; "strings")
func clean() []string {
 safeKeys:=map[string]bool{"PATH":true}
 var envs []string
	for _, kv := range os.Environ() {
		parts := strings.SplitN(kv, "=", 2)
		if len(parts) != 2 {
			continue
		}
		k := parts[0]
		upper := strings.ToUpper(k)
		if strings.Contains(upper, "KEY") ||
			strings.Contains(upper, "TOKEN") ||
			strings.Contains(upper, "SECRET") ||
			strings.Contains(upper, "AUTH") ||
			strings.Contains(upper, "PASSWORD") ||
			strings.Contains(upper, "CREDENTIAL") ||
			strings.HasPrefix(upper, "ANTHROPIC_") ||
			strings.HasPrefix(upper, "OPENAI_") ||
			strings.HasPrefix(upper, "GEMINI_") ||
			strings.HasPrefix(upper, "DEEPSEEK_") ||
			strings.HasPrefix(upper, "SLACK_") ||
			strings.HasPrefix(upper, "GITHUB_") ||
			strings.HasPrefix(upper, "AWS_") {
			continue
		}
		if safeKeys[k] || strings.HasPrefix(k, "LC_") {
			envs = append(envs, kv)
		}
	}
return envs
}
