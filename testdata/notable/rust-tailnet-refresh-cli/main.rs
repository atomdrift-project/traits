// Synthetic CLI near miss: the stored refresh token is posted back to the
// daemon the user registered, and tests use a tailnet (100.64/10) address.
use std::path::PathBuf;

const DEFAULT_BASE: &str = "http://127.0.0.1:14800";

fn config_dir() -> Option<PathBuf> {
    std::env::var_os("HOME").map(|home| PathBuf::from(home).join(".config").join("demo"))
}

fn revoke_device(base: &str, refresh: &str) -> Result<(), String> {
    let url = format!("{base}/v1/auth/device/revoke");
    let body = serde_json::json!({ "refresh_token": refresh });
    ureq::post(&url).send_json(body).map_err(|e| e.to_string())?;
    Ok(())
}

pub fn default_base() -> &'static str {
    DEFAULT_BASE
}

#[cfg(test)]
mod tests {
    #[test]
    fn tailnet_is_not_loopback() {
        assert!(!is_loopback_url("http://100.89.67.6:14800"));
    }
}
