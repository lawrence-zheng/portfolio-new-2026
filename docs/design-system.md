# Design system

The rules every page follows. When something here and a page disagree, this file wins and the page gets fixed (as its own small change, with a visual check).

## Typography

Sizes live in `tailwind.config.ts` (`theme.extend.fontSize`). The `.type-*` classes in `app/globals.css` bundle family, size, line height, tracking and weight. **Use the class, not the raw size.**

| Class | Font | Size | Use for |
|---|---|---|---|
| `.type-h1` | Source Serif Pro | fluid 40 → 56px | Page title, one per page |
| `.type-h2` | Source Serif Pro | fluid 28 → 36px | Section titles |
| `.type-h3` | Source Serif Pro | fluid 20 → 24px | Sub-sections, card titles |
| `.type-h4` | Source Sans Pro, semibold | 18px | Small headings, labels with weight |
| `.type-body` | Source Sans Pro | fluid 17 → 18px | Paragraphs |
| `.type-small` | Source Sans Pro | 16px | Secondary text |
| `.type-caption` | Source Sans Pro | 14px | Image captions, footnotes |
| `.type-eyebrow` | Source Sans Pro, semibold, uppercase | 13px, wide tracking | Kickers above headings |

JetBrains Mono (`font-mono`) is for code-like or pixel-UI details only.

Rules:
- No `text-xs` … `text-9xl` or `text-[Npx]` in pages. If no role fits, add a role here and in the config rather than a one-off.
- Layout (margin, alignment, color) stays at the call site; the class handles only type.
- `<em>` renders bold, not italic, and takes the section's accent color.

## Color

Defined in `tailwind.config.ts` under `colors.portfolio` and in `context/color-context.tsx`.

| Token / value | Role |
|---|---|
| `portfolio.text.primary` `#000000` | Body and headings |
| `portfolio.text.secondary` `#333333` | Secondary text |
| `portfolio.text.muted` `#666666` | Captions, meta |
| `portfolio.card` `#f5f5f5` | Card backgrounds |
| `portfolio.accent.gray` `#e5e5e5` | Borders, dividers |

**Accent themes.** The homepage filter switches the accent, exposed as `primaryColor` from `useColorContext()`:

| Theme | Accent | Tint (backgrounds, gradients) |
|---|---|---|
| Product design (default) | teal `#22A3B4` | `#f0f9ff` |
| UX research | sunset orange `#d97944` | `#fdf0e6` |
| UI engineering | evening purple `#4e3380` | `#e6e9fd` |

Rules:
- Read the accent from `useColorContext()`; don't hardcode it.
- `#4EB1B3` is the old teal. It still appears in several components (info cards, quotation, side nav). Replace with `#22A3B4` / `primaryColor` when touching those files.
- The tints are currently hardcoded in each page. Next cleanup: add them as `portfolio.tint.*` tokens and replace the literals.
- The shadcn `--background`, `--primary`, etc. variables and the `.dark` theme in `globals.css` come from the starter template and aren't used by portfolio pages. Don't build on them.

## Layout and breakpoints

- Tailwind defaults: `sm` 640, `md` 768, `lg` 1024, `xl` 1280. Most layouts switch at `md`.
- Mobile first: write the phone layout, then add `md:` / `lg:` overrides.
- Every change is checked at **375px, 768px and 1280px** before it ships (see `CLAUDE.md`).
- Case study pages import `styles/case-study.css` for shared section, caption and divider styles. `styles/globals.css` is unused.

## Components to reuse

Before building something new, check `components/`: `key-insight`, `quotation`, `info-card` / `info-card-group`, `lightbox` / `enhanced-lightbox`, `before-after-slider`, `term-tooltip`, `project-side-nav`, `project-timeline`, `pixel-decoration`. `components/ui/` is the shadcn kit; use it for primitives (dialog, tooltip, tabs).

## Migration status

| Page | Uses `.type-*` |
|---|---|
| `/` (home) | Partly |
| `/3m` | Yes (reference page) |
| `/pixel-art` | Partly |
| `/icpsr-project`, `/delallo`, `/play-for-people-skills`, `/govini`, `/placeholder-project` | No, migrate when the page comes out from behind "Coming soon" |
