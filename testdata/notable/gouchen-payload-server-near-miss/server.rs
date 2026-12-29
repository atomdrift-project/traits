use std::net::TcpListener;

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
