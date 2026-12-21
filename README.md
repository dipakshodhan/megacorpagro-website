# megacorpagro.com

The Megacorp Agro website, built with [Astro](https://astro.build) as a fast static site. Content, logo and photos were carried over from the old WordPress site.

## Edit content

| What | Where |
| --- | --- |
| Phone, email, address, social links | `src/data/site.ts` |
| English product text | `src/data/site.ts` (`productsEn`) |
| Arabic product text | `src/data/products-ar.ts` |
| All other page text, English and Arabic | `src/data/strings.ts` |
| Blog posts | `src/content/blog/en/*.md` and `src/content/blog/ar/*.md` (same file name in both) |
| Images | `public/images/` |
| Page layouts (shared by both languages) | `src/views/` |
| Colours and fonts | `src/styles/global.css` |

## Languages

English pages live at `/`, Arabic (right-to-left) at `/ar/`. Every page has a language switch in the header.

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
