import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';

// Old WordPress URLs (/index.php/...) keep working: each gets a redirect page to its new address.
const pages = ['about-us', 'our-products', 'solvika-peat-moss', 'terreau-substrat', 'coco-peat', 'contact-us', 'blog', 'store-locator'];
const redirects = Object.fromEntries(pages.map((p) => [`/index.php/${p}`, `/${p}/`]));
for (const f of fs.readdirSync('./src/content/blog/en')) {
  const old = fs.readFileSync(`./src/content/blog/en/${f}`, 'utf8').match(/^oldPath: "(.+?)\/?"$/m)?.[1];
  if (old) redirects[old] = `/blog/${f.replace(/\.md$/, '')}/`;
}

export default defineConfig({
  site: 'https://megacorpagro.com',
  trailingSlash: 'always',
  redirects,
  integrations: [sitemap({ filter: (url) => !url.includes('/index.php/') && !url.includes('/thank-you/') })],
});
