const token = localStorage.getItem("token");
fetch('/api/profile', {headers: {Authorization: `Bearer ${token}`}});
fetch('/api/preferences', {method: 'POST', body: JSON.stringify({theme: 'dark'})});
