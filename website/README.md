# schettada.com

Edit public/index.html and commit changes to GitHub before deployment. Production uses the schettada-resume Worker from main, with website as the build root. Cloudflare manages both host routes separately. The Worker redirects www to the apex.

Run `npx wrangler deploy --dry-run` to check bundling. Wrangler runs stamp.mjs before bundling to refresh the timestamp and sitemap. The generated bundle embeds all four public files.

After deployment verify https://schettada.com/, the www redirect, /robots.txt and /sitemap.xml. Never commit deployment credentials.
