{ Lists the COM programs in the current directory with DOS find-first
  and find-next, then prints each name. Reads no file contents. }
program ComList;
Uses Dos;
Var
  Reg  : Registers;
  Mask : String[12];
Begin
  Mask := '*.COM' + #0;
  Reg.AH := $4E;
  Reg.CX := 0;
  Reg.DS := Seg(Mask);
  Reg.DX := Ofs(Mask[1]);
  MsDos(Reg);
  While Reg.Flags and FCarry = 0 Do
  Begin
    Writeln('listed');
    Reg.AH := $4F;
    MsDos(Reg);
  End;
End.
