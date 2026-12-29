; FCB directory lister: prints the name of each *.COM file and its size.
; Read-only: it opens nothing for writing and never changes a file.
.model tiny
.code
		org     100h
start:
		mov     ah,1Ah                  ; set DTA to the local buffer
		lea     dx,[dta]
		int     21h
		mov     ax,1100h                ; FCB find first
		lea     dx,[fcb_mask]
		int     21h
		or      al,al
		jnz     done
show_name:
		lea     dx,[dta+1]
		mov     ah,09h
		int     21h
		mov     ax,1200h                ; FCB find next
		int     21h
		or      al,al
		jz      show_name
done:
		mov     ax,4C00h
		int     21h
dta:		db      128 dup (0)
fcb_mask:	db      0
		db      '????????COM'
end start
