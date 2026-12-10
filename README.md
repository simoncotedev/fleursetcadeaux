# Fleurs & Cadeaux

Nuxt 4 site, pre-rendered to static HTML (`nuxt generate`), with a menu PDF link managed in Storyblok.

- `/` is the French page, `/en` the English page.
- The Storyblok menu link is baked into the HTML at build time and refreshed in the browser on load.

## Storyblok setup

This project already has a repository. In Storyblok's blueprint setup screen, use **Skip Blueprint setup** instead of creating a new GitHub repository.

1. In Storyblok, create or open your space.
2. Go to **Settings > Access Tokens** and copy a Preview token for local editing.
3. Copy `.env.example` to `.env.local` and set:

```bash
VITE_STORYBLOK_ACCESS_TOKEN=your_preview_token
VITE_STORYBLOK_MENU_STORY=menus
```

4. If your Storyblok space is not in the EU region, set `VITE_STORYBLOK_REGION` too.
5. In Storyblok, create a content type component named `menu_files`.
6. Add an Asset field named `menu`.
7. Go to Content and create a story named `Menus` with slug `menus`.
8. Use the `menu_files` content type and upload/select the menu PDF in that field.
9. Run the site:

```bash
npm run dev
```

The `VITE_*` names still work; `NUXT_PUBLIC_STORYBLOK_TOKEN`, `NUXT_PUBLIC_STORYBLOK_MENU_STORY` and `NUXT_PUBLIC_STORYBLOK_REGION` work too.

Without `VITE_STORYBLOK_ACCESS_TOKEN`, or if Storyblok content cannot be loaded, the menu link is unavailable until the Storyblok asset is configured.

## Development

```bash
npm install
npm run dev
npm run build    # static site in dist/ (copy of .output/public)
npm run preview
```

## Deploy (Render static site)

- Build command: `npm install && npm run build`
- Publish directory: `dist` (or `.output/public`)
- No SPA rewrite rule is needed: every page is a real HTML file and `404.html` is generated.
- Optional: add the Render deploy hook URL as a Storyblok webhook on publish so the menu link in the HTML stays fresh.
