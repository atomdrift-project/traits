async function saveContext(text) {
  try {
    const fields = parseContext(text);
    if (Object.keys(fields).length) {
      await store.snapshot({ keys: fields, cmd: 'context' });
    }
  } catch (_) {}
}
