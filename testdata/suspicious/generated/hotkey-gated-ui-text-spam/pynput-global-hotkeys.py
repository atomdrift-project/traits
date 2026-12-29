from pynput import keyboard as kb
from pynput.keyboard import Controller, Key
import time

ctrl = Controller()

def flood():
    for _ in range(100):
        ctrl.type("join my channel")
        ctrl.press(Key.enter)
        ctrl.release(Key.enter)
        time.sleep(0.02)

with kb.GlobalHotKeys({'<ctrl>+b': flood}) as h:
    h.join()
