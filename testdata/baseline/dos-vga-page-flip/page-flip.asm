; VGA page flip: writes the CRTC start address for the displayed page.
        .model tiny
        org     100h
start:
        mov     dx,3D4h         ; CRTC index port
        mov     al,0Ch          ; start address high
        mov     ah,byte ptr page
        out     dx,ax
        mov     ax,4C00h
        int     21h
page    db      0
        end     start
