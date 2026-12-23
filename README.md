# smartretail.hkrma.org

Static website of the HKRMA Smart Retail programme (智慧零售).

- `public/` is the website. Cloudflare Pages publishes it as it is; there is no build step.
- `public/en/` holds the English pages and `public/zh/` the Chinese pages. A page address has no `.html` ending, e.g. `/en/event-details`.
- `public/images/` holds the pictures.
- `public/_redirects` sends short addresses such as `/abby-leung` to the right page.
- The events have ended, so the registration form and the site search are not part of this version.

## How to change the site

1. Create a branch and edit the files in `public/`.
2. Open a pull request. Cloudflare Pages builds a preview at `https://<branch>.<project>.pages.dev`.
3. After approval the change is merged into `main` and published automatically.

This repository is public. Do not add personal data, passwords or internal documents.
