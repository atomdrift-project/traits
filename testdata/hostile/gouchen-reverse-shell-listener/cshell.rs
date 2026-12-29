// Reverse-shell listener controller: accept implants and send command lines.
use std::io::{Read, Write};
use std::net::{TcpListener, TcpStream};

fn handle(mut stream: TcpStream) {
    let mut buf = [0u8; 128];
    let _ = stream.read(&mut buf);
    let cmd = String::from_utf8_lossy(&buf).trim().to_string();
    let _ = stream.write_all(format!("{cmd}\n").as_bytes());
}

pub fn serve(port: u16) -> std::io::Result<()> {
    let listener = TcpListener::bind(("0.0.0.0", port))?;
    loop {
        let (stream, _peer) = listener.accept()?;
        handle(stream);
    }
}

fn protocol() -> &'static str {
    "GC1 <token> <identity> | <cmd> | GC2 <exit> <len>"
}
