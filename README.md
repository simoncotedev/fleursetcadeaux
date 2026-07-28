# Fleurs & Cadeaux

Vue 3 + Vite site with menu PDF links managed in Storyblok.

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
6. Add these Asset fields:
   - `food_menu`
   - `drink_menu`
7. Go to Content and create a story named `Menus` with slug `menus`.
8. Use the `menu_files` content type and upload/select the menu PDFs in those fields.
9. Run the site:

```bash
npm run dev
```

Without `VITE_STORYBLOK_ACCESS_TOKEN`, or if Storyblok content cannot be loaded, the app renders the existing fallback Dropbox menu links.

## Development

```bash
npm install
npm run dev
npm run build
```
