from pynput import keyboard as kb
from pynput.keyboard import Controller, Key

ctrl = Controller()

def paste_sig():
    ctrl.type("Best regards")
    ctrl.tap(Key.enter)

for idx in range(3):
    print(idx)

with kb.GlobalHotKeys({'<ctrl>+s': paste_sig}) as h:
    h.join()
