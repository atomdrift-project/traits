function dec(z) {
  const t0 = performance["now"]();
  const Y = [];
  for (let i = 0; i < z["length"]; i++) Y["push"](z[i] & 255);
  metrics["record"](performance["now"]() - t0, "decode");
  return Y;
}
