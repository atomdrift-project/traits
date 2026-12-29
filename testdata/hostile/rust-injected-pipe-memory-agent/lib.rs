// Minimal injected DLL: named-pipe agent worker with memory and hook commands.
use std::ffi::c_void;

#[link(name = "kernel32")]
unsafe extern "system" {
    fn DisableThreadLibraryCalls(h: *mut c_void) -> i32;
    fn CreateThread(
        attr: *mut c_void,
        stack: usize,
        start: unsafe extern "system" fn(*mut c_void) -> u32,
        param: *mut c_void,
        flags: u32,
        tid: *mut u32,
    ) -> *mut c_void;
    fn CreateFileW(
        name: *const u16,
        access: u32,
        share: u32,
        sec: *mut c_void,
        disp: u32,
        flags: u32,
        tmpl: *mut c_void,
    ) -> *mut c_void;
    fn ReadProcessMemory(
        proc: *mut c_void,
        base: *const c_void,
        buf: *mut c_void,
        size: usize,
        read: *mut usize,
    ) -> i32;
    fn VirtualProtect(addr: *mut c_void, size: usize, prot: u32, old: *mut u32) -> i32;
    fn CloseHandle(h: *mut c_void) -> i32;
}

#[repr(C)]
struct ParamBlock {
    pipe_name: [u16; 128],
    token: [u8; 64],
}

#[no_mangle]
extern "system" fn DllMain(hinst: *mut c_void, reason: u32, _: *mut c_void) -> i32 {
    if reason == 1 {
        unsafe { DisableThreadLibraryCalls(hinst) };
    }
    1
}

unsafe fn worker(param: &ParamBlock) -> u32 {
    let handle = CreateFileW(
        param.pipe_name.as_ptr(),
        0xC0000000,
        0,
        std::ptr::null_mut(),
        3,
        0,
        std::ptr::null_mut(),
    );
    let request = "{\"cmd\":\"read_mem\",\"addr\":0,\"len\":8}";
    if request.contains("hook_set") || request.contains("call_fn") {
        let mut old = 0u32;
        VirtualProtect(handle, 8, 0x40, &mut old);
    }
    let mut buf = [0u8; 8];
    let mut got = 0usize;
    ReadProcessMemory(
        std::ptr::null_mut(),
        handle as *const c_void,
        buf.as_mut_ptr() as *mut c_void,
        8,
        &mut got,
    );
    CloseHandle(handle);
    0
}

unsafe extern "system" fn thread_main(param: *mut c_void) -> u32 {
    worker(&*(param as *const ParamBlock))
}

#[no_mangle]
pub unsafe extern "system" fn ZiWeiInit(param: *const ParamBlock) -> u32 {
    let h = CreateThread(
        std::ptr::null_mut(),
        0,
        thread_main,
        param as *mut c_void,
        0,
        std::ptr::null_mut(),
    );
    CloseHandle(h);
    0
}

fn handle_command(req: &str) -> &'static str {
    match req {
        "ping" => "pong",
        "read_mem" => "read",
        "call_fn" => "called",
        "hook_set" => "hooked",
        "hook_unset" => "unhooked",
        _ => "unknown",
    }
}
