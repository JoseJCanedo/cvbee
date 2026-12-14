# Chattahoochee Valley Beekeepers Association Website

A modern, bold Next.js website for the CVBA — built with HeroUI v3, Tailwind CSS v4, and MDX-powered updates.

---

## Tech Stack

- **Next.js 15** (App Router)
- **HeroUI v3** (free) + **HeroUI Pro v3** (license required)
- **Tailwind CSS v4**
- **next-mdx-remote** for MDX-powered update posts
- **next-themes** for dark/light mode
- **Deployed on Render**

---

## HeroUI Pro License Setup

> ⚠️ Required before running `npm install` if you want Pro components.

1. Create a `.npmrc` file in the project root (this file is gitignored):

```
//registry.heroui.com/:_authToken=YOUR_LICENSE_KEY_HERE
```

2. Install the Pro package:

```bash
npm install @heroui/pro
```

3. Your license key can be found at https://heroui.pro/dashboard

> If you skip this step, free HeroUI components will still work. Pro components are marked with comments in the source.

---

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Managing Content

Site text lives in `content/`. See [CONTRIBUTING.md](CONTRIBUTING.md). Officers, locations, counties,
dues, swarm phone and the marketplace switch are in `src/lib/constants.ts`.

Contact form settings are listed in `.env.example`.

---

## Deployment (Render)

1. Connect your GitHub repo to Render
2. Set build command: `npm run build`
3. Set start command: `npm start`
4. Add environment variable for HeroUI Pro if needed:
   `HEROUI_LICENSE_TOKEN=your_key_here`
   Then in `.npmrc`: `//registry.heroui.com/:_authToken=${HEROUI_LICENSE_TOKEN}`
