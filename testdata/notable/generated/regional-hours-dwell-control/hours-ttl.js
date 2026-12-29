const now = Date.now();
const last = Number(localStorage.getItem('last-sync'));
if (!last) {
  localStorage.setItem('last-sync', String(now));
} else if (now - last > 24 * 3600000) {
  console.log('refresh cached settings');
}
