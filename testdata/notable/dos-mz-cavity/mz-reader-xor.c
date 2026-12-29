/* Instruction listing for an XOR buffer transformer, without self-copy. */
EXE_MAGIC equ 'ZM'
MASK equ (OPCODE XOR (low(EXE_MAGIC)))*PAGE
    repe scasb
    xor byte ptr ds:[bx],ah
    rep stosb
