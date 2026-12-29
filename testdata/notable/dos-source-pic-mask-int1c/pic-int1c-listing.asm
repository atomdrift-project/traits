;timer and keyboard mask
	mov ax,251Ch
	mov dx,offset Int1cHandler
	int 21h
	in al,21h
	or al,03h
	out 21h,al
	mov ax,2521h
	int 21h
