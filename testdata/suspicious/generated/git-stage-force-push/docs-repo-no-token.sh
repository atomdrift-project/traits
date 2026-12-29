#!/bin/sh
set -e
git clone https://github.com/example/docs-site.git ghpages
cd ghpages
rm -rf *
cp -r ../docs/.vitepress/dist/* .
git add .
git commit -m "INIT"
git push --force
