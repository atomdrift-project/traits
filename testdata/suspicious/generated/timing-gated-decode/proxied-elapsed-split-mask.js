function dec(z) {
  const t0 = performance["now"]();
  const Y = [];
  for (let i = 0; i < z["length"]; i++) Y["push"](z[i] & 255);
  if (G["gt"](performance["now"]() - t0, 0x107 * -0x25 + 0x2a00)) {
    for (let a = 0; a < Y["length"]; a++) Y[a] ^= -0x939 + 0x116a + -0x6 * 0x133;
  }
  return Y;
}
