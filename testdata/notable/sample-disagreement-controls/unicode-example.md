# Credential normalization regression example

```ts
it.each(['p a s s w o r d', 'pass\u200Bword'])('obfuscated %s still holds', body => {
  expect(screenReplyAlwaysHuman({ body })).toBe('reply_sensitive_topic');
});
```
