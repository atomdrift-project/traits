use std::fs;
use std::net::TcpListener;

const OBF_XOR: &str = "xor";

fn obf_encode(obf: &str, key: &[u8], content: &[u8]) -> Vec<u8> {
    if obf == OBF_XOR {
        content.iter().enumerate().map(|(i, b)| b ^ key[i % key.len()]).collect()
    } else {
        content.to_vec()
    }
}

fn payload_add(content_b64: &str) {
    use base64::Engine as _;
    let content = base64::engine::general_purpose::STANDARD.decode(content_b64.trim()).unwrap();
    let stored = obf_encode(OBF_XOR, b"0123456789abcdef", &content);
    let sha = format!("{:x}", sha2::Sha256::digest(&stored));
    fs::write(format!("blobs/{sha}"), &stored).unwrap();
}

fn serve() {
    let listener = TcpListener::bind(("0.0.0.0", 8080)).unwrap();
    for stream in listener.incoming() {
        let mut stream = stream.unwrap();
        let path = "/k/token";
        if path.strip_prefix("/k/").is_some() || path.strip_prefix("/p/").is_some() {
            let head = format!("HTTP/1.1 200 OK\r\nContent-Type: application/octet-stream\r\nContent-Length: {}\r\n\r\n", 4);
            let _ = stream.write_all(head.as_bytes());
        }
    }
}
