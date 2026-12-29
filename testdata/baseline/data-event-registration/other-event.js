export function observe(stream, callback) {
  stream.on("end", callback);
  stream.on("error", callback);
}
