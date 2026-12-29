use sha2::{Digest, Sha256};
fn main() {
    let host = hostname::get().unwrap().into_string().unwrap();
    let digest = Sha256::digest(host.as_bytes());
    if hex::encode(digest) != include_str!("allowed.txt").trim() {
        std::process::exit(0);
    }
}
