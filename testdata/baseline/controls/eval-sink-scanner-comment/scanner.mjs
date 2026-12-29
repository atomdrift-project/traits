// The scanner reports a sink call wherever it stands: `eval("2+2")` fires the
// same as `eval(req.body)`. It does not trace taint.
export const SINK = /\beval\s*\(/;
export function hits(text) {
  return text.split("\n").filter((line) => SINK.test(line));
}
