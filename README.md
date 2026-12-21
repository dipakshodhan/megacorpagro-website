# megacorpagro.com

The Megacorp Agro website, built with [Astro](https://astro.build) as a fast static site. Content, logo and photos were carried over from the old WordPress site.

## Edit content

| What | Where |
| --- | --- |
| Phone, email, address, social links, WhatsApp number | `src/data/site.ts` |
| Product text, specs and pack sizes | `src/data/site.ts` (`products`) |
| Stores on the Store Locator page | `src/data/stores.ts` |
| Blog posts | `src/content/blog/*.md` (add a new `.md` file to publish a post) |
| Images | `public/images/` |
| Page layouts | `src/pages/` |
| Colours and fonts | `src/styles/global.css` |

## Run locally

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static site in dist/
```

## Contact form

The form posts to [FormSubmit](https://formsubmit.co), which emails each message to info@megacorpagro.com. The very first submission sends a one-time confirmation email to that inbox; click the link in it to activate the form.

## Old links

Old WordPress addresses (`/index.php/...`) redirect to the new pages, both as redirect pages (any host) and as 301 rules in `public/.htaccess` (Hostinger/Apache).
