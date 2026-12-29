from ctypes import windll

def install(callback):
    return windll.user32.SetWindowsHookExW(13, callback, 0, 0)
