from ctypes import windll

WH_MOUSE_LL = 14

def install(callback):
    return windll.user32.SetWindowsHookExW(WH_MOUSE_LL, callback, 0, 0)
