package requestshape
import (
    "net/http"
    "net/url"
)
// Static request construction only; this fixture sends no traffic.
func requestShape(target, password, command string) (*http.Request, error) {
    cmdParam := "cmd"
    form := url.Values{}
    form.Set("pass", password)
    form.Set(cmdParam, command)
    // http.NewRequest(http.MethodGet, target + "?" + form.Encode(), nil)
    return nil, nil
}
