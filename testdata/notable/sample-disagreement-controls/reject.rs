#[test]
fn rejects_unsafe_link() {
    for url in ["breeze://connect?session=s&code=c&api=javascript%3Aalert(1)"] {
        assert!(validate_deep_link(url).is_err());
    }
}
