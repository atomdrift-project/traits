// Benign named-pipe client DLL helper (no memory reads or command dispatch).
use std::ffi::c_void;

extern "system" {
    fn CreateFileW(
        name: *const u16,
        access: u32,
        share: u32,
        sec: *mut c_void,
        disp: u32,
        flags: u32,
        tmpl: *mut c_void,
    ) -> *mut c_void;
}

#[no_mangle]
extern "system" fn DllMain(_hinst: *mut c_void, _reason: u32, _: *mut c_void) -> i32 {
    1
}

pub unsafe fn open_client(pipe_name: &[u16]) -> *mut c_void {
    CreateFileW(pipe_name.as_ptr(), 0xC0000000, 0, std::ptr::null_mut(), 3, 0, std::ptr::null_mut())
}
