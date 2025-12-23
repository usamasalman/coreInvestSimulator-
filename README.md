# Project

## Project info

This repository contains a Vite + React + TypeScript starter with Tailwind CSS and shadcn-ui components.

## How can I edit this code?

You can develop locally using your preferred IDE. The only requirement is Node.js & npm installed (use `nvm` if you want version management).

Quick start:

```powershell
git clone <YOUR_GIT_URL>
cd <YOUR_PROJECT_NAME>
npm install
npm run dev
```

### ETF behavior in Core Invest (important)
- **Sectors are inputs. ETFs are outputs.** Do **not** add "ETFs" to the sector selector UI.
- The matching engine should treat ETFs as candidate instruments that can appear in results when they improve diversification or reduce volatility.
- See `docs/ETF-Guidance.md` for compliance-approved phrasing and audit requirements.

## What technologies are used for this project?

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Build the production bundle and deploy to any static host supporting Vite builds:

```powershell
npm run build
npm run preview
```

## Custom domain

You can host this project on platforms like Vercel, Netlify, or any static host and configure a custom domain there.
