const scope = { _attachments: [] };
const level = document.getElementById('sound-level').value;
localStorage.getItem('sound-level');
fetch('https://cdn.example.org/audio', {
  headers: { Authorization: `Bearer ${level}` },
});
