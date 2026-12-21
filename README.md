# Acalanes Data Science Club

The club website at [ahsdata.com](https://ahsdata.com) shares meeting details, student projects, leadership and past events.

## Site

- `/` - Club homepage, Friday lunch meetings, projects, leadership and contact links
- `/datafest` - Acalanes Data Fest 2026 recap, winners, gallery, schedule and sponsors
- `/judge` - Judge application page
- `/sponsor` - Sponsor information and downloadable prospectus

The site uses Vite, vanilla JavaScript and CSS. Vercel serves the static site and API routes.

## Local development

```bash
npm install
npm run dev         # Start the local Vite server
npm run build       # Build the production site into dist/
npm run preview     # Preview the production build
npm test            # Run the Node.js test suite
npm run prospectus  # Regenerate the sponsorship PDF from the sponsor page
```

## Repository map

- `index.html` — Club homepage and leadership profiles
- `datafest.html` - Event recap
- `judge.html`, `sponsor.html` — Judge and sponsor pages
- `src/` — Page styles and JavaScript interactions
- `public/` — Logos, sponsor assets, prospectus, and other static files
- `api/` — Vercel serverless endpoints, including GroupMe tools
- `scripts/` — Prospectus generation and GroupMe utilities
- `.github/workflows/groupme-reminders.yml` — Scheduled club meeting reminders
- `GROUPME_REMINDERS.md`, `GROUPME_MODERATION.md` — GroupMe setup and operations

## Deployment

Vercel detects the Vite app automatically. Use `npm run build` as the build command and `dist` as the output directory. The rewrites for `/datafest`, `/judge` and `/sponsor` are defined in `vercel.json`.

The GroupMe reminder and moderation features require environment variables and GitHub Actions secrets. Follow the setup guides above; never commit bot IDs, tokens, or shared secrets to the repository.
