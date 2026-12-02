# Diskârd

A satirical marketing site for a "bespoke garbage collection service" that delivers trash instead of removing it, built with Next.js and Supabase.

**Live demo: [diskard.vercel.app](https://diskard.vercel.app/)**

![Diskârd home page hero: "Premium Waste, Personalized."](public/images/preview.png)

The project began as an attempt to fix one visual bug on the Ridwell site and grew into a full parody of a subscription-service landing page. It is a layout and component exercise: the copy is a joke, the responsive build is not.

## Features

- Multi-page marketing site: home, categories, pricing, "opacity", FAQ hub and four FAQ detail pages
- Desktop navigation bar and a slide-out burger menu on mobile
- Alternating image/text content sections with randomly generated "blob" shapes behind each image
- Contact form that writes submissions to a Supabase `contacts` table, and a `/contacts` page that lists them
- Open Graph and Twitter card metadata for link previews

## How it's built

- **Reusable section components.** Pages are composed from a small set of props-driven components (`Hero`, `Blade`, `Callout`, `CardGrid`, `FAQ`). `Blade` takes a `reverse` flag to alternate image and text sides.
- **Media queries for inline styles.** Most styling is inline, so a `useMediaQuery` hook (`hooks/useMediaQuery.jsx`) drives layout changes at 960px: flex direction, image size, padding, grid columns and the switch to the mobile menu.
- **Generated organic shapes.** `utils/randomBorderRadiusGenerator.js` builds an eight-value `border-radius` string so each image and its two background layers get a different blob outline.
- **Data-driven navigation and FAQ.** Header links and FAQ cards are defined as arrays in `data/` and mapped into components, so adding a page means adding one entry.
- **Supabase client.** `lib/supabaseClient.js` creates one shared client; `utils/dataUtils.js` wraps the insert and select calls used by the form and the contacts page.

## Tech stack

- Next.js 13 (Pages Router), React 18, JavaScript
- Supabase (`@supabase/supabase-js`)
- `react-burger-menu`, `next/image`
- CSS Modules plus inline styles
- ESLint with the Airbnb config and `jsx-a11y`

## Running locally

Requires Node.js 16+ and a Supabase project with a `contacts` table (`id`, `first_name`, `last_name`, `email`, `message`).

```bash
git clone https://github.com/AaronMullan/diskard.git
cd diskard
npm install
```

Create `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
```

Then:

```bash
npm run dev    # http://localhost:3000
npm run lint
npm run build && npm start
```
