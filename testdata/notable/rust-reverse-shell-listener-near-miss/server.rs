// Ordinary Rust TCP echo server.
use std::io::{Read, Write};
use std::net::TcpListener;

fn main() -> std::io::Result<()> {
    let listener = TcpListener::bind("127.0.0.1:9000")?;
    loop {
        let (mut stream, _) = listener.accept()?;
        let mut buf = [0u8; 256];
        let n = stream.read(&mut buf)?;
        stream.write_all(&buf[..n])?;
    }
}
