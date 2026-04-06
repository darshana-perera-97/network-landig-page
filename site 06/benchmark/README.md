# Startup Next.js Template

A production-ready startup website template built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4.

This README explains:

- What features are already implemented
- How the design and UX system works
- How to run and customize this project
- How to create another website using this codebase as a base

## 1. Tech Stack

- Next.js 16 (App Router)
- React 19
- TypeScript
- Tailwind CSS 4
- `next-themes` for dark mode

Node version required: `>=20`

## 2. Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`

### Production

```bash
npm run build
npm start
```

## 3. Scripts

- `npm run dev` - start development server
- `npm run build` - create production build
- `npm run start` - start production server
- `npm run lint` - run lint checks

## 4. Environment Setup

Create `.env` in project root:

```env
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

You can add more keys later for API, CMS, auth, and email service.

## 5. Implemented Pages

- `/` - landing page (hero, features, video, brands, about, testimonials, pricing, blog, contact)
- `/about`
- `/blog`
- `/blog-details`
- `/blog-sidebar`
- `/contact`
- `/signin`
- `/signup`
- `/error`

Main page files are in `src/app/`.

## 6. Implemented Features

- Responsive header with mobile menu
- Sticky navbar on scroll
- Dark/light theme toggle
- Reusable section title component
- Feature cards (data-driven)
- Brand logo section (light/dark logo variants)
- Testimonials section
- Pricing cards with monthly/yearly UI toggle
- Blog cards and blog details layout
- Video modal
- Scroll-to-top button

Component folders are in `src/components/`.

## 7. Design System (UI)

Design tokens live in `src/styles/index.css` using Tailwind theme variables.

Key design points:

- Primary color: `#4a6cf7`
- Structured grayscale palette for surfaces/text
- Custom shadows for cards and sticky header
- Mobile-first breakpoints (`xs` to `2xl`)
- Clean spacing rhythm (`py-16`, `md:py-20`, `lg:py-28` style pattern)

Typography:

- Font: Inter via `next/font/google`
- Consistent heading/body scale through utility classes

## 8. UX Patterns

- Clear top navigation with quick access to important pages
- Mobile navigation optimized with collapsible menu
- Visual feedback on scroll (sticky header + shadow)
- Theme toggling for user preference
- Content is chunked into readable sections
- Reusable cards create consistent scanning behavior
- Smooth scroll-to-top improves long-page navigation

## 9. Current Limitations (Important)

This template is frontend-complete but some features are placeholder/demo only:

- Contact form UI exists, but no backend submit handler yet
- Newsletter form UI exists, but no backend submit handler yet
- Sign in / sign up UI pages exist, but no real auth integration yet
- Blog content is static demo data (no dynamic slug/CMS yet)

If you want full production behavior, implement API routes and integrations.

## 10. How To Make Another Website From This Template

Use this as a repeatable blueprint.

### Step 1: Create a new copy

```bash
git clone <your-repo-url> my-new-site
cd my-new-site
npm install
```

### Step 2: Define your new brand

Update these first:

- `src/app/layout.tsx` metadata (title/description)
- Logo files in `public/images/logo/`
- Hero text in `src/components/Hero/index.tsx`

### Step 3: Update navigation and routes

- Edit menu links in `src/components/Header/menuData.tsx`
- Add/remove route pages under `src/app/`

### Step 4: Replace section content

Data-first files to update:

- `src/components/Features/featuresData.tsx`
- `src/components/Brands/brandsData.tsx`
- `src/components/Blog/blogData.tsx`
- `src/components/Testimonials/` data file

### Step 5: Tune visual identity

- Change colors and shadows in `src/styles/index.css`
- Keep contrast readable in both light and dark themes

### Step 6: Connect real functionality

Recommended production upgrades:

- Contact form -> API route + email service
- Newsletter -> email marketing provider
- Auth pages -> NextAuth/Auth.js or custom auth
- Blog -> CMS (Sanity, Contentful, etc.) or MDX

### Step 7: QA checklist before launch

- Mobile test (small, medium, large screens)
- Dark/light mode visual test
- Form validation and error states
- Metadata and social preview tags
- Lighthouse performance check
- Broken links check

### Step 8: Deploy

Recommended options:

1. Vercel (easiest, managed hosting)
2. Docker container on your own server (advanced)

### 8.1 Deploy to Vercel (Recommended)

You can deploy directly from this folder without extra config.

**Option A – Vercel dashboard (no CLI):**

1. Commit and push this project to GitHub/GitLab/Bitbucket.
2. Go to https://vercel.com and create an account.
3. Click **New Project** → **Import** your repo.
4. Framework preset: **Next.js** (it should auto-detect).
5. Build settings:
	- Build command: `npm run build`
	- Output: defaults are fine (Next.js app router).
6. (Optional) Add environment variables (same as your local `.env`).
7. Click **Deploy** – Vercel will build and give you a production URL.

**Option B – Vercel CLI from this folder:**

```bash
npm install -g vercel
vercel
```

Then follow the prompts:

- Link to (or create) a Vercel project
- Confirm `npm run build` as the build command
- Accept defaults for the rest

To update the live site later:

```bash
vercel --prod
```

### 8.2 Deploy with Docker (for your own server)

This repo already contains a `Dockerfile` that builds a standalone Next.js image.

Build the image locally:

```bash
docker build -t element-network-app .
```

Run the container:

```bash
docker run -d -p 3000:3000 --name element-network element-network-app
```

Then open `http://localhost:3000` (or your server’s IP/DNS on port 3000).

On Windows, Docker Desktop must be installed and running (with WSL2/virtualization enabled) for these commands to work.

## 11. Suggested Folder Strategy For Your Next Website

Keep this pattern:

- `src/app/` for routes
- `src/components/Common/` for reusable UI primitives
- `src/components/<SectionName>/` for section-specific components and data
- `src/types/` for TypeScript models
- `public/images/` for all assets

This structure scales well when you build 2nd, 3rd, and 4th websites from the same base.

## 12. License

This project is open source and can be used for personal and commercial projects. See `LICENSE`.

## 13. Next Practical Upgrades

If you want, start with this order:

1. Real contact/newsletter backend
2. Real authentication
3. Dynamic blog with CMS
4. SEO improvements (Open Graph images per page)
5. Analytics and conversion tracking
