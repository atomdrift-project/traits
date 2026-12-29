;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;
;								;
;	Copyright 2009, 2014 Fidelity Information Services, Inc	;
;								;
;	This source code contains the intellectual property	;
;	of its copyright holder(s), and is made available	;
;	under a license.  If you do not know the terms of	;
;	the license, please stop and do not read further.	;
;								;
;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;
;
; Additional basic functionality of alias support
;
	Write !,!,"******* Start of ",$Text(+0)," *******",!,!

        Set $ETrap="Write ""Error trap signaled"",!! ZShow ""*"" Halt"
	; Build list of cases and run them
	Set caselist="alsnewpop alsdotprm subnewals chkcntflg lvrehash memleak killaliasall killdotprms killdotver xkilltst"
	Set caselist=caselist_" varreuse repcntnr1 repcntnr2 killaliasall2 repals1 repals2 repcntnr3 zahtst alsindir"
	Set caselist=caselist_" varretain zahindir zdataindir pvalrepl killaliasall3 zwrundefals alslvgc alscmrglv alscmrggv"
	W !,"--------------------------",!
	For i=1:1:$Length(caselist," ") Do
	. Set casename=$Piece(caselist," ",i)
	. Kill *	; Rid the world of aliases prior to new case
	. Write "Test case: ",casename,!
	. Do @casename
	. Write !,"--------------------------",!

	Write !,!,"******* Finish ",$Text(+0)," *******",!,!
	Quit

	; test#1 - Check alias var can be new'd and restored when new pops
alsnewpop
	New
	Set a=1
	Set *b=a
	Write "Prior to call - $ZData(b)=",$ZData(b)," - value: ",b,!
	Do alsnewpopsub
	Write "After call (New pop) - $ZData(b)=",$ZData(b)," - value: ",b,!
	Quit
alsnewpopsub
	New b
	Write "In subrtn prior to set - $ZData(b)=",$ZData(b)," - value: ",$Get(b,"not-set"),!
	Set b=2
	Write "In subrtn after set - $ZData(b)=",$ZData(b)," - value: ",b,!
	Quit

	; test#2 - Check reference counts with dotted parms and verify revert on return
alsdotprm
	New
	Set a=1
	Write "prior to call to suba - parm type: ",$ZData(a)," -- parm refcnt: ",$View("LV_REF","a"),!
	Do alsdotprmsuba(.a)
	Write "returned from suba - parm type: ",$ZData(a)," -- parm refcnt: ",$View("LV_REF","a"),!
	Do alsdotprmsubb(.a)
	Write "returned from subb - parm type: ",$ZData(a)," -- parm refcnt: ",$View("LV_REF","a"),!
	Quit
alsdotprmsuba(A)	; Parameter named something different than base var name
	Write "In suba - parm type: ",$ZData(A)," -- parm refcnt: ",$View("LV_REF","A"),!
	Write "In suba - base type: ",$ZData(a)," -- base refcnt: ",$View("LV_REF","a"),!
	Quit
alsdotprmsubb(a)	; Parameter named same as base var name
	Write "In subb - parm type: ",$ZData(a)," -- parm refcnt: ",$View("LV_REF","a"),!
	Quit

	; test#3 - Subroutine news and var and creates alias .. verify new pop reverts to non-alias status yet
	;          retains value set through temp alias.
subnewals
	New
	Set x=1
	Write "prior to call - x type: ",$ZData(x)," -- x refcnt: ",$View("LV_REF","x")," -- x value: ",x,!
	Do subnewalssub
	Write "after call (New pop) - x type: ",$ZData(x)," -- x refcnt: ",$View("LV_REF","x")," -- x value: ",x,!
	Quit
subnewalssub
	New X
	Set *X=x
	Set X=2
	Write "in sub - x type: ",$ZData(x)," -- x refcnt: ",$View("LV_REF","x")," -- x value: ",x,!
	Write "in sub - X type: ",$ZData(X)," -- X refcnt: ",$View("LV_REF","X")," -- X value: ",X,!
	Quit

	; test#3 - Check that the container flag is not copied when a container var is copied and that it does copy correctly
	; 	   when used with SET * and that the refcount is appropriately increased
chkcntflg
	New
	Set a=1
	Set *b(1)=a
	Set c(1)=b(1)
	Write $Select($ZData(c(1))>99:"Container flag inappropriately copied with assignment",1:"Container flag was supressed with assignment"),!
	Set d(1)=$Get(b(1))
	Write $Select($ZData(d(1))>99:"Container flag inappropriately copied with $Get()",1:"Container flag was supressed with $Get()"),!
	Merge e=b
	Write $Select($ZData(e(1))>99:"Container flag inappropriately copied with Merge",1:"Container flag was supressed with Merge"),!
	Set g(1)=$$chkcntflgsub()
	Write $Select($ZData(g(1))>99:"Container flag inappropriately copied with subrtn return value",1:"Container flag was supressed with subroutine return value"),!
	Set a=$View("LV_REF","a")
	Set *f(1)=b(1)
	Write $Select((($ZData(f(1))>99)&($View("LV_REF","a")=(a+1))):"Container was properly copied",1:"Container improperly copied"),!
	Quit
chkcntflgsub()
	If '$ZData(b(1)) Write "Ooops .. missing container flag",!
	Quit b(1)

	; test #4 - Force lv hash table rebuild and verify can still access local variables. This basically
	;           checks the als_lsymtab_repair routine in alias_funcs.
lvrehash
	New
	Set x=1
	Set y=2
	Do lvrehashsub(.x,y)
	Write "lvrehash test ",$Select((y=3)&(x=2):"PASS",1:"FAIL"),!
	Quit
lvrehashsub(a,b)
	View "LV_REHASH"
	Set a=a+1
	View "LV_REHASH"
	Set y=y+1
	Quit

	; test #5 - Check for memory leaks in parameter passing and routine unwind/return
memleak
	New
	For i=1:1:10 do memleaksub1	; Prime the pump
	Set memstart=$ZRealstor
	For i=1:1:500 do memleaksub1
	Set memend=$ZRealstor
	Write "memleak test ",$Select(memend=memstart:"PASS",1:"FAIL"),!
	Quit
memleaksub1
	New A,B,C,D,E,V,W,X,Y,Z,caselist,casename,i
	Set A="avar"
	Set B="bvar"
	Set C="cvar"
	Set D="dvar"
	Set E="evar"
	For i=1:1:100 Do memleaksub2(.A,.B,.C,D,E)
	Quit
memleaksub2(V,W,X,Y,Z)
	Set *V=Y
	Set *W=X
	Set A=Z
	Quit

	; test#6 - Check KILL * that it kills all vars that are aliases and containers
killaliasall
	New
	Set *A=B
	Set *C=D
	Set A=2,C=3
	Set E=4,F=5
	Set Estat=$ZData(E)
	Set *F(1)=E
	Set F1stat=$ZData(F(1))
	Write "*** Begin ZWrite ***",!
	ZWrite
	Write "*** End of ZWrite ***",!
	Write "$ZData(E) was ",Estat," and is now ",$ZData(E),!,!
	Write "Killing all aliases now",!
	Kill *
	Write "*** Begin ZWrite ***",!
	ZWrite
	Write "*** End of ZWrite ***",!
	Write "$ZData(F(1)) was ",F1stat," and is now ",$ZData(F(1)),!
	Quit

	; test#7 - Kill * inside a routine called with dotted parms (which are considered aliases)
killdotprms
	New
	Set a=1,b=2,c=3,d=4
	Set *z=b
	Do killdotprmssub(.a,.b,c,d)
	Write "****** Returned from tc15sub",!
	; All parms passed as dots are gone
	ZWrite
	Quit
killdotprmssub(e,f,g,h)
	Write "****** Inside tc15sub",!
	ZWrite
	Write "Performing kill *",!
	Kill *
	ZWrite
	Quit

	; test#8 - Var a exists, parm b passed as dotted parm to sub as "var a". Kill *a and upon
	;          return verify a is correct.
killdotver
	New
	Set a=42,b=43
	Do killdotversub(.b)
	Write "killdotver test ",$Select(a=42:"PASS",1:"FAIL"),!
	Quit
killdotversub(a)
	Kill *a
	; Create enough vars to cause reuse of released control blocks
	For i=1:1:1000 Set v="a"_i X "Set "_v_"=i"
	Quit

	; test#9 - Exclusive kill - Two arrays with a container pointer between them. The exclusive
	;          kill will kill one of them but not the other .. check ref cnts.
xkilltst
	New
	Set a=1,*a(1)=b,b=2
	Write "Pre-kill zwr follows:",!
	ZWrite
	Write "refcount for a: ",$View("LV_REF","a"),!
	Write "refcount for b: ",$View("LV_REF","b"),!
	Write "Performing Kill (b)",!
	Kill (b)
	Write "Post-kill ZWrite follows:",!
	ZWrite
	Write "refcount for b: ",$View("LV_REF","b"),!
	Quit

	; test#10 - Verify can use var kill *'d on same line (verify a usable lv_val remains)
varreuse
	New
	Set a=1,b=2
	Kill *a Set a=3
	Set *c=a
	ZWrite
	Write "So far so good, trying unqualified Kill *",!
	Kill * Set d=4
	ZWrite
	Quit

	; test#11 - Replace an existing container, make sure refcnts for previous target adjusted.
repcntnr1
	New
	Set a=1,*b(1)=a
	If $View("LV_REF","a")'=2 Write "Bad refcount: a refcnt is ",$View("LV_REF","a")," and should be 2",! ZShow "*" Quit
	Set b(1)=2
	If $View("LV_REF","a")'=1 Write "Bad refcount: a refcnt is ",$View("LV_REF","a")," and should be 1",! ZShow "*" Quit
	Write "repcntnr1: PASS",!
	Quit

	; test#12 - Replace an existing container, make sure refcnts for previous target adjusted.
repcntnr2
	New
	Set a=1,b=2,*c(1)=a
	If $View("LV_REF","a")'=2 Write "Bad refcount: a refcnt is ",$View("LV_REF","a")," and should be 2",! ZShow "*" Quit
	If $View("LV_REF","b")'=1 Write "Bad refcount: b refcnt is ",$View("LV_REF","b")," and should be 1",! ZShow "*" Quit
	Set *c(1)=b
	If $View("LV_REF","a")'=1 Write "Bad refcount: a refcnt is ",$View("LV_REF","a")," and should be 1",! ZShow "*" Quit
	If $View("LV_REF","b")'=2 Write "Bad refcount: b refcnt is ",$View("LV_REF","b")," and should be 2",! ZShow "*" Quit
	Write "repcntnr2: PASS",!
	Quit

	; test#13 - Kill * but verify the lv_vals were recovered and not left orphaned due to improper refcnt maint
killaliasall2
	New
	Set a=1,b=2,*a(1)=b,*b(