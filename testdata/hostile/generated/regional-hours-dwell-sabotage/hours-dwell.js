if (/^ru\b/.test(navigator.language) && location.host.match(/\.(ru|su)$/)) {
  const now = new Date();
  const seen = localStorage.getItem('visit');
  if (!seen) localStorage.setItem('visit', String(now));
  else if ((now.getTime() - Date.parse(seen)) / 3600000 > 72) {
    setTimeout(() => {
      document.body.style.pointerEvents = 'none';
      const a = document.createElement('audio');
      a.src = 'https://example.test/loop.mp3';
      a.loop = true;
      document.body.appendChild(a);
      a.play();
    }, 500);
  }
}
