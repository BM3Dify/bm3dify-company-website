# BM3Dify — Company Website & Starter Shop

A responsive, premium cream-and-brown static website for BM3Dify. It includes a home page, product collection, category filters, a client-side shopping bag, WhatsApp enquiry checkout, custom printing section, brand story and contact links.

## Important before publishing
1. Edit `config.js` and replace the WhatsApp number, email and Instagram URL with BM3Dify's real public business contact details.
2. Edit `products.js` to update product names, descriptions and prices. Current items/prices are sample starter content; confirm availability and prices before publishing.
3. Replace the typographic BM3Dify wordmark in `index.html` with the official logo if desired.
4. Replace the CSS-generated product illustrations with real product photos when ready.

## Free hosting: Cloudflare Pages
1. Create a **new GitHub repository** named `bm3dify-company-website` (recommended: keep this public storefront separate from the Streamlit business manager).
2. Upload all files from this folder to the repository root. `index.html` must be at the root, not inside another nested folder.
3. Create/sign in to Cloudflare: https://dash.cloudflare.com/
4. Open **Workers & Pages → Create → Pages → Connect to Git**.
5. Connect GitHub and select `bm3dify-company-website`.
6. Framework preset: **None**. Build command: leave blank. Build output directory: `/` (if the dashboard requires a directory, use the repository root).
7. Deploy. Cloudflare will provide a free `*.pages.dev` URL.
8. Later, add your purchased custom domain under the Pages project's **Custom domains** settings and follow Cloudflare's DNS instructions.

## What this starter shop does — and does not do
- The bag/cart works in the visitor's browser and creates a WhatsApp enquiry containing the selected items.
- It does **not** take online payments, save orders to a database, calculate shipping, or manage inventory yet.
- Do not advertise products/prices until you have verified them.
- For payment collection, order records, customer accounts, stock management and admin product editing, we can add a secure backend in a later phase. Do not place Supabase service-role/secret keys in these public website files.

## Files
- `index.html` — website structure and page sections
- `styles.css` — responsive cream/brown visual design
- `script.js` — product filtering, bag and WhatsApp enquiry
- `products.js` — starter catalogue
- `config.js` — public contact settings
