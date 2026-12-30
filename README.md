# BM3Dify Premium Store — Cloudflare Pages

Responsive static storefront with six product categories, search, category filtering, shopping bag, subtotal and WhatsApp enquiry checkout.

## Before publishing
1. Replace `assets/logo-placeholder.svg` with your approved BM3Dify logo (keep the same filename).
2. Edit `config.js` with your real WhatsApp number (country code + number, digits only), email and Instagram URL.
3. Edit `products.js`. Product names, prices and descriptions are sample/indicative; confirm them before accepting orders.
4. Current product images are concept-style emoji illustrations with a BM3DIFY text watermark. Replace these with your own/licensed product photographs and add the watermark to those images before uploading. The watermark is not embedded into photo files.
5. Test the WhatsApp checkout on mobile.

## Cloudflare Pages settings
Connect this GitHub repository using Pages, not Workers.
- Framework preset: None
- Build command: leave blank (or `exit 0` if required)
- Build output directory: `/` or `.`
- Root directory: default `/`
No build step is required.

## Current limitations
This is a front-end catalogue and WhatsApp order enquiry flow. It does not yet process UPI/card payments, store orders in Supabase, manage inventory or customer accounts.
