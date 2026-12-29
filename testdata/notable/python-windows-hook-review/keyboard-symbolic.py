from ctypes import windll

WH_KEYBOARD_LL = 13

def install(callback):
    return windll.user32.SetWindowsHookExA(WH_KEYBOARD_LL, callback, 0, 0)
