; FCB record writer: appends one fixed record to DATA.DAT. Targets a named
; data file only; it does not search for executables.
.model tiny
.code
		org     100h
start:
		mov     ah,1Ah
		lea     dx,[dta]
		int     21h
		mov     ah,0Fh                  ; FCB open
		lea     dx,[data_fcb]
		int     21h
		mov     word ptr [data_fcb+0Eh],1
		mov     ah,28h                  ; FCB random block write
		lea     dx,[record]
		mov     cx,16
		int     21h
		mov     ah,10h                  ; FCB close
		lea     dx,[data_fcb]
		int     21h
		mov     ax,4C00h
		int     21h
dta:		db      128 dup (0)
data_fcb:	db      0
		db      'DATA    DAT'
		db      25 dup (0)
record:		db      'rec'
end start
