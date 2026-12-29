; Small string decoder for a loader. No file I/O.
.model tiny
.code
        org 100h
start:
        mov     si,offset Blob
        mov     cx,20h
dec_loop:
        xor     byte ptr [si],5h
        inc     si
        loop    dec_loop
        mov     ax,4C00h
        int     21h
; EXE header probe used by a packer stub
        mov     ax,word ptr [bx]
        cmp     ax,4D5Ah
        je      is_exe
is_exe:
        ret
Blob    db      'secret'
end start
