struct Url { host: String }
impl Url { fn hostname(&self) -> &str { &self.host } }
fn main() {
    let u = Url { host: "example.com".into() };
    println!("{}", u.hostname());
}
