/* Instruction listing for an MZ header reader and buffer copier. */
EXE_MAGIC equ 'ZM'
MASK equ (OPCODE XOR (low(EXE_MAGIC)))*PAGE
    repe scasb
    rep movs byte ptr es:[di],cs:[si]
    rep stosb
