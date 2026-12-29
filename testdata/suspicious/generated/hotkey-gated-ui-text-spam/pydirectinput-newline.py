import keyboard as kb
import pydirectinput as pdi

def burst():
    for _ in range(40):
        pdi.write("spam line\n")

kb.add_hotkey("f9", burst)
kb.wait()
