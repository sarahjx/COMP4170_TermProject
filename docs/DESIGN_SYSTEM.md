# Design System

Design system and CSS framework for the Font Generator app (Days 1–2).

## Files

| File | Purpose |
|------|--------|
| `public/css/design-system.css` | Tokens: colors, typography, spacing, radii, shadows |
| `public/css/reset.css` | Minimal reset |
| `public/css/framework.css` | Layout, utilities, components (buttons, cards, form, header) |
| `public/css/main.css` | Imports the above |

## Tokens (design-system.css)

- **Colors**: `--color-ink`, `--color-paper`, `--color-primary`, `--color-accent`, borders, semantic (success, warning, error)
- **Typography**: `--font-sans`, `--font-mono`; sizes `--text-xs` … `--text-5xl`; `--leading-*`, `--weight-*`
- **Spacing**: `--space-0` … `--space-24`
- **Layout**: `--container-narrow/default/wide`, `--sidebar-width`, `--header-height`
- **Radii**: `--radius-sm` … `--radius-full`
- **Shadows**: `--shadow-sm` … `--shadow-xl`
- **Transitions**: `--ease-out`, `--duration-fast/normal/slow`

Optional **dark theme**: set `data-theme="dark"` on `<html>` to use dark variables.

## Framework (framework.css)

- **Layout**: `.container`, `.stack`, `.cluster`, `.switcher`, `.sidebar-layout`, `.grid`, `.grid--2/3/4`
- **Typography**: `.text-xs` … `.text-5xl`, `.font-medium/semibold/bold`, `.text-muted`, `.text-subtle`
- **Spacing**: `.mt-*`, `.mb-*`, `.p-*`, `.gap-*`
- **Components**: `.btn`, `.btn--primary/secondary/ghost/accent`, `.card`, `.input`, `.label`, `.header`, `.nav`, `.badge`

## Views

- **Layout**: `views/layouts/base.ejs` — HTML shell, nav, Google Fonts (Inter, JetBrains Mono), main.css
- **Pages**: `views/pages/home.ejs`, `browse.ejs`, `preview.ejs`, `dashboard.ejs` (placeholders for browse/preview/dashboard)

Layout receives `contentPartial` (e.g. `'pages/home'`) and `title`; optional `stylesheets` and `scripts` arrays for per-page assets.

## Next (Days 3–5)

- Replace placeholders with full font preview, browse, and dashboard UIs
- Add font preview (Lorem ipsum, H1–H6), Google Fonts integration, export as styles/variables
