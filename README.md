# MARCAKE TRADING OPC website

A one-page Next.js website for browsing MARCAKE TRADING OPC's cakes, food, desserts, beverages, food packs, and catering services. Customer questions and orders go to the Viber number supplied by the business.

## Website files

- `app/page.tsx` contains the visible page content, product categories, and Viber links.
- `app/globals.css` contains the colors, layout, typography, and phone-size styling.
- `app/layout.tsx` contains the page title and sharing description.
- `public/marca-logo.jpg` is the supplied company logo.

## Updating the site

To change page text or categories, edit `app/page.tsx`. To change the visual style, edit `app/globals.css`. To replace the logo, replace `public/marca-logo.jpg` with the new image and keep the same filename.

After this repository is connected to Vercel, changes saved to the GitHub `main` branch can trigger a fresh deployment. The deployment instructions will be added after the Vercel setup is complete.
