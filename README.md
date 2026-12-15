# Mojo’s Restaurant

A responsive website concept for Mojo’s Restaurant in Harare. The project uses the Next.js App Router, TypeScript, Tailwind CSS, Lucide icons and local fonts and images.

## Run locally

Use Node.js 22 with npm. On a fresh checkout, run `npm ci`. Run `npm run dev` from the project root and open [localhost:3000](http://localhost:3000).

Check TypeScript with `npm run typecheck`. For a production preview run `npm run build` and then `npm start`.

## Edit the website

- [app/page.tsx](app/page.tsx) assembles the page, story, opening hours and contact section.
- [app/globals.css](app/globals.css) defines the Tailwind theme, fonts, poster composition and responsive layout.
- [lib/restaurant.ts](lib/restaurant.ts) holds contact details, business hours, menu items and prices.
- [components](components) contains the navigation, portrait and carousel, gallery, menu and booking form.
- [lib/booking.ts](lib/booking.ts) calculates times in Harare and prepares the WhatsApp message. The site never confirms a booking or stores customer details. Guests review and send a request in WhatsApp.
- [public/assets](public/assets) holds the photos, sharing preview, typefaces and licences. [IMAGERY.md](IMAGERY.md) lists the generated assets and prompts.

## Vercel

The [public concept](https://mojos-harare.vercel.app) runs on Vercel. The project is `meekness-projects/mojos-harare`. This directory is linked locally. To publish a future revision from here after testing, run `npx vercel --prod --scope meekness-projects` while signed into the right Vercel account. The .vercel directory, local environment files and the pitch archive are excluded from source control. The deployed website uses the Next.js project in this directory.

## Before a restaurant launch

The [Google listing](https://share.google/gTKyibtDPc6VBOfWK), [Explore Zimbabwe](https://explorezimbabwe.co.zw/harare/place/mojo-s-restaurant) and [Waze](https://www.waze.com/live-map/directions/zw/harare-province/harare/mojos-restaurant?to=place.ChIJ3yLQUQylMRkRFrET5sj7874) informed the location, opening hours and phone details. [This Is Harare](https://thisisharare.com/eat/mojos-restaurant) describes the garden and tableside service. [The Menu](https://themenu.co.zw/listings/restaurants/mojo-s.html) lists photos of menus from several years.

Confirm the prices, menu, business hours and WhatsApp number with Mojo’s. Review the wordmark and replace the illustrative photos with approved images. The site includes a concept label and requests that search engines leave it out of their index. Review both before the restaurant officially launches.
