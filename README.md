# Football Nostalgia (Next.js pilot)

## Run it
```
npm install
npm run dev      # http://localhost:3000
npm run build    # production check
```
Deploy on Vercel as usual. In Vercel, add the environment variable
`NEXT_PUBLIC_SITE_URL` = your real domain (e.g. https://footballnostalgia.co.za)
so WhatsApp messages contain a working link to the shirt.

## Everyday edits
| I want to...                    | Edit this                         |
|---------------------------------|-----------------------------------|
| Add / edit a shirt, its story   | `src/data/products.js`            |
| Mark a shirt sold               | `available: false` in that file   |
| Add a new brand filter          | Just give a shirt that `brand`    |
| Put a shirt under Collabs       | Set `collab: 'Name x Name'`       |
| Change WhatsApp, Instagram, email | `src/data/site.js`              |
| Colours, spacing, fonts         | top of `src/app/globals.css`      |

Shirt photos go in `public/shirts/` named `club-brand-season-view.webp`
(e.g. `arsenal-nike-0708-front.webp`), then list them in `images`.
