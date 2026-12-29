package requestshape
import (
    "net/http"
    "context"
    "net/url"
)
// Static request construction only; this fixture sends no traffic.
func requestShape(target, password, command string) (*http.Request, error) {
    cmdParam := "cmd"
    form := url.Values{}
    form.Set("pass", password)
    form.Set(cmdParam, command)
    return http.NewRequestWithContext(context.Background(), http.MethodGet, target + "?" + form.Encode(), nil)
}
