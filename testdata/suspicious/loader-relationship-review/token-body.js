function sendState() {
 const token = localStorage.getItem('token');
 fetch('/api/collect', {method: 'POST', body: JSON.stringify({content: token})});
}
