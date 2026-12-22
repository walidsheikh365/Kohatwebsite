#!/usr/bin/env bash
# Static build for GitHub Pages. Usage: PAGES_BASE_PATH=/repo-name scripts/build-pages.sh
set -euo pipefail
cd "$(dirname "$0")/.."

# Server-only pieces that a static export cannot contain; restored on exit.
stash=$(mktemp -d)
# The sitemap and robots routes are dropped too: the preview should not be indexed.
mv src/proxy.ts src/app/robots.ts src/app/sitemap.ts "$stash/"
mv "src/app/[lang]/[...missing]" "$stash/missing"
restore() {
  mv "$stash/proxy.ts" src/proxy.ts
  mv "$stash/robots.ts" "$stash/sitemap.ts" src/app/
  mv "$stash/missing" "src/app/[lang]/[...missing]"
}
trap restore EXIT

rm -rf out
GITHUB_PAGES=1 npx next build

# English lives at the site root; Urdu stays under /ur.
cp -r out/en/. out/
[ -f out/404.html ] || cp out/en/index.html out/404.html
touch out/.nojekyll
printf "User-agent: *\nDisallow: /\n" > out/robots.txt
echo "Static site written to out/"
