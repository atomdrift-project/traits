fn render(lang: &str, pass: &str) -> String {
    let path = format!("language/{lang}/bd.tmpl");
    let tmpl = std::fs::read_to_string(path).unwrap();
    tmpl.replace("{pass}", pass)
}
