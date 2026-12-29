const BD_TEMPLATE_FILE: &str = "bd.tmpl";

fn render(tmpl: &str, pass: &str) -> String {
    tmpl.replace("{pass}", pass)
}

fn write_probe(b64: &str, path: &str) -> (String, String) {
    (
        format!("printf %s '{b64}'|base64 -d>'{path}'"),
        format!("head -c 16 '{path}'|base64"),
    )
}
