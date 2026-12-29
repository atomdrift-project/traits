export function observe(stream, callback) {
  stream.on (
    "data",
    callback
  );
}
