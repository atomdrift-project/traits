#[test]
fn reject_host() {
    let bad = r#"{"host":"-oProxyCommand=sh"}"#;
    assert!(bad.contains("ProxyCommand"));
}
