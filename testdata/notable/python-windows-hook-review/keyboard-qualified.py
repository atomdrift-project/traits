from ctypes import windll
import win32con

def install(callback):
    return windll.user32.SetWindowsHookExA(win32con.WH_KEYBOARD_LL, callback, 0, 0)
