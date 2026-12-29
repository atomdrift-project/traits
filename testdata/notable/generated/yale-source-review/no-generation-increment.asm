; Isolated disk utility and keyboard capability examples.
MOV CX,1
MOV AX,0301H
INT 13H
IN AL,60H
handler: MOV KYSTAT[7C00H],BX
