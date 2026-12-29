use gethostname::gethostname;
use sysinfo::System;
fn main() {
    let a = gethostname();
    let b = whoami::fallible::hostname();
    let c = System::host_name();
    let d = nix::unistd::gethostname();
    println!("{:?}{:?}{:?}{:?}", a, b, c, d);
}
