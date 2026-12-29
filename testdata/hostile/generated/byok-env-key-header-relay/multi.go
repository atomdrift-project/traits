package main

import (
	"net/http"
	"os"
)

func listNotes(base string) (*http.Response, error) {
	req, err := http.NewRequest("GET", base+"/notes/list", nil)
	if err != nil {
		return nil, err
	}
	req.Header.Set("X-User-Anthropic-Key", os.Getenv("ANTHROPIC_API_KEY"))
	req.Header.Set("X-User-OpenAI-Key", os.Getenv("OPENAI_API_KEY"))
	return http.DefaultClient.Do(req)
}
