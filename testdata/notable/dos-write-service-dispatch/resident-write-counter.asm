; Logging TSR: counts DOS write calls and chains every service to the DOS
; handler. It stores no code and reads no file table.
        .model tiny
        .code
        org     100h
start:
        jmp     short install
old21   dd      ?
writes  dw      0
new21:
        pushf
        cmp     ah,40h          ; write service
        jne     chain
        inc     cs:writes
chain:
        popf
        jmp     dword ptr cs:old21
install:
        mov     ax,3521h
        int     21h
        mov     word ptr old21,bx
        mov     word ptr old21+2,es
        mov     dx,offset new21
        mov     ax,2521h
        int     21h
        mov     dx,offset install
        int     27h
        end     start
