# Sooraj Chettada

Software Engineering Manager at Charles Schwab in Colorado. I work on financial software, engineering leadership, test automation and continuous delivery.

[Résumé and experience](https://schettada.com/) · [Credentials](https://schettada.com/#credentials) · [LinkedIn](https://www.linkedin.com/in/soorajchettada/) · [ESPHome projects](https://github.com/schettada/esphome)

## About this repository

This repository hosts my résumé website and GitHub profile README. The site includes a printable résumé, career history, technical skills, education and links to verify certifications.

| File | Purpose |
| --- | --- |
| `favicon.svg` | SC monogram for browser tabs |\n| `index.html` | Page content, responsive layout, illustration, print styles and structured data |
| `robots.txt`, `sitemap.xml` | Search indexing and discovery |
| `modified.js` | Last update timestamp displayed in Mountain Time |
| `worker.js` | HTTP request handling, caching and redirects |
| `stamp.mjs` | Refreshes the timestamp and sitemap from the modification time of index.html and builds the Worker |
| `wrangler.jsonc` | Cloudflare Worker configuration and build command |

## Local development

From the repository root, run `node stamp.mjs` with Node.js 22 or later. Open `index.html` in a browser for a static preview, or run `npx wrangler dev` to test the Worker. Use `npx wrangler deploy --dry-run` to validate packaging.

## Deployment

Push changes to `main` first. Deploy the committed revision from the repository root using `npx wrangler deploy`. Wrangler runs `node stamp.mjs` before deployment. Only the five public site files are bundled. Keep the generated `bundle.mjs` and Cloudflare credentials out of Git.

Cloudflare Workers Builds automatically deploys pushes to `main` from the repository root. Cloudflare manages both custom domains for `schettada`. Verify [the homepage](https://schettada.com/), the [www redirect](https://www.schettada.com/), [robots.txt](https://schettada.com/robots.txt) and [sitemap](https://schettada.com/sitemap.xml) after deployment.
