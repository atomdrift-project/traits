#!/bin/sh
cat <<'BOOTSTRAP'
#!/bin/sh
printf %s H4sIAAAAAAAC/0tNzshXSMusKCktStXNz8up5AIAxF/43BIAAAA= | base64 -d | gunzip | bash
BOOTSTRAP
