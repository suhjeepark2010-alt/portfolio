#!/bin/sh
# Publishes dist/ as the only commit on the gh-pages branch.
set -e
url=$(git remote get-url origin)
name=$(git config user.name)
email=$(git config user.email)
tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
cp -R dist/. "$tmp"
touch "$tmp/.nojekyll"
cd "$tmp"
git init -q -b gh-pages
git add -A
git -c user.name="$name" -c user.email="$email" commit -q -m "Deploy site"
git -c credential.helper= -c credential.helper='!gh auth git-credential' push -q --force "$url" gh-pages
echo "Published to gh-pages"
