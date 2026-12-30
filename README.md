# Kohat Cement website

Redesign of [kohatcement.com](https://www.kohatcement.com), in English and Urdu. The Next.js app is in [`web/`](web/README.md); the site plan is in [`docs/site-plan.md`](docs/site-plan.md).

## Preview

**[View the GitHub Pages preview](https://walidsheikh365.github.io/Kohatwebsite/)**

Every push to `main` builds a static preview and publishes it to GitHub Pages (`.github/workflows/pages.yml`, using `web/scripts/build-pages.sh`). The preview has no server, so it leaves out the legacy-URL redirects, security headers and sitemap that the production build provides, and it asks search engines not to index it.
