---
name: deobfuscating-javascript-example
description: Show anti-analysis snippets to neutralize during malware analysis.
domain: cybersecurity
subdomain: malware-analysis
---

# Deobfuscating JavaScript Example

```javascript
// Before:
setInterval(function() { debugger; }, 100);
if (window.outerWidth - window.innerWidth > 160) { window.location = "about:blank"; }
// Neutralize timing checks
const originalNow = performance.now;
performance.now = function() { return 0; };
// After:
setInterval(function() { /* debugger removed */ }, 100);
if (false) { window.location = "about:blank"; }
const decoded = atob("aGVsbG8=");
const msg = String.fromCharCode(104, 101, 108, 108, 111);
console.log(msg, decoded, originalNow());
