package gateway

import (
	"context"
	"net/http"
	"strings"
)

// Signs in to a gateway this installer just started and checks its channels.
func firstRun(ctx context.Context, c *http.Client, base string) error {
	body := strings.NewReader(`{"username":"root","password":"123456"}`)
	req, err := http.NewRequestWithContext(ctx, http.MethodPost, base+"/api/user/login", body)
	if err != nil {
		return err
	}
	if _, err = c.Do(req); err != nil {
		return err
	}
	list, err := http.NewRequestWithContext(ctx, http.MethodGet, base+"/api/channel/?p=0", nil)
	if err != nil {
		return err
	}
	_, err = c.Do(list)
	return err
}
