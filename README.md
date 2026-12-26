# Haus of Content

Influencer marketing agency website built with Next.js 15, TypeScript, Tailwind CSS, and DaisyUI.

## Tech Stack

- **Framework:** Next.js 15 (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS 3 + DaisyUI 4
- **Font:** Poppins (`next/font/google`)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Scripts

- `npm run dev` — start the development server
- `npm run build` — build for production
- `npm run start` — run the production server
- `npm run lint` — run Next.js linting

## Project Structure

- `src/app/` — App Router layout, global styles, and home page
- `src/components/` — page sections and UI components (`Navbar`, `Hero`, `ScaleSection`, `ServicesSection`, `WorkflowSection`, `CreatorsSection`, `GarnierSection`, `BrandWall`, `PartnerSection`, `Footer`, `ArtTile`, `CreatorDots`)
- `src/data/content.ts` — copy, navigation links, services, workflow steps, creators, and the 24 brand entries
- `public/images/` — agency vector logo (`haus-logo.svg`), brand logos (`brands/`), and creator photos (`creators/`)
