struct Signature { all: &'static [&'static [&'static str]] }
static SIGNATURES: &[Signature] = &[Signature { all: &[] }];
fn first_satisfied(h: &str) {
    h.contains(needle);
}
