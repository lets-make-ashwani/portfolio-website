# Ashwani Vishwakarma — Developer Portfolio

Personal portfolio website showcasing projects, skills, technical articles, and contact details for **Ashwani Vishwakarma**.

**Live Site:** [ashwani.online](https://ashwani.online)  
**Mirror:** [portfolio-website-two-khaki-57.vercel.app](https://portfolio-website-two-khaki-57.vercel.app)

## Overview

Built with the Next.js App Router and TypeScript, this portfolio presents featured backend, AI, and full-stack software projects along with an About page, Blog posts, Contact form (via Web3Forms), and floating WhatsApp contact integration.

## Tech Stack

- **Framework:** Next.js, React, TypeScript
- **Animations & UI:** Framer Motion, Lucide React, Sharp (image optimization)
- **Contact Form:** Web3Forms API
- **Deployment:** Vercel

## Project Structure

```text
portfolio-website/
├── app/                 # Next.js App Router pages (about, contact, layout, etc.)
├── components/          # Reusable UI components (Footer, HeroAvatar, etc.)
├── data/                # Structured project and blog post data
├── hooks/               # Custom React hooks
├── lib/                 # Shared helpers
├── public/              # Static assets and illustrations
├── next.config.ts
├── package.json
└── .env.example
```

## Setup

```bash
git clone https://github.com/lets-make-ashwani/portfolio-website.git
cd portfolio-website
npm install
cp .env.example .env.local
npm run dev
```

## Environment Variables

See `.env.example`:

- `NEXT_PUBLIC_WEB3FORMS_KEY` — Web3Forms access key for the contact form.
- `VITE_WEB3FORMS_KEY` — Legacy key reference (cleanup planned along with unused Vite template leftovers).

## License

No license file is currently included in this repository. All rights reserved by the author unless otherwise specified.
