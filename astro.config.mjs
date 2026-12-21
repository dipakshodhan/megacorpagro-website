import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Old WordPress URLs (/index.php/...) are 301-redirected by public/.htaccess (Hostinger/Apache).
// No Astro redirect pages: an "index.php" folder in the output makes Apache send "/" to "/index.php/".
export default defineConfig({
  site: 'https://megacorpagro.com',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (url) => !url.includes('/thank-you/') })],
});
