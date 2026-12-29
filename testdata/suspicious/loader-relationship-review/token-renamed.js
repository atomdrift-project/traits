setTimeout(() => {
 const session = window.sessionStorage.getItem ( "access_token" );
 fetch('/api/state', {"method": "POST", "body": JSON.stringify({session})});
}, 1000);
