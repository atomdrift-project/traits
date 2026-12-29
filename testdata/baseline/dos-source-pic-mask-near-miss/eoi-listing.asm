;end of interrupt only
	mov ax,2521h
	mov dx,offset Int21Handler
	int 21h
	mov al,20h
	out 20h,al
	mov ah,4ch
	int 21h
