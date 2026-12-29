; Utility that reads a handle's System File Table entry and emits a near
; jump into a code buffer. It issues no write service.
        .model tiny
        org     100h
start:
        mov     ax,1220h        ; job file table number for the handle
        mov     bx,5
        int     2Fh
        mov     ax,1216h        ; SFT entry address
        int     2Fh
        mov     di,offset patch
        mov     al,0E9h         ; near JMP opcode
        stosb
        mov     ax,4C00h
        int     21h
patch   db      3 dup (0)
        end     start
