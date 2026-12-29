#!/bin/sh
set -e
git clone https://${GITHUB_USERNAME}:${GITHUB_TOKEN}@github.com/example/docs-site.git ghpages
cd ghpages
rm -rf * .well-known
cp -r ../docs/.vitepress/dist/* .
git add .
git commit -m "INIT"
git push --force
