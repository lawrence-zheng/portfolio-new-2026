# Lawrence Zheng's portfolio

Source for https://lawrencezheng.com. Next.js 15 (App Router), React 19, Tailwind 3, shadcn/ui, pnpm. Deployed on Vercel.

**This repo is public.** Never commit private career material, case study passwords for real employers' work, salary details, or anything from Lawrence's private notes. Those live in the Claude project's files (see "Where context lives").

## Run it locally

```sh
pnpm install   # first time on a computer, or after package.json changes
pnpm dev       # http://localhost:3000, hot reload
pnpm build     # run before pushing; catches what dev mode doesn't
```

Needs Node 20+ and pnpm (`npm i -g pnpm`). Local preview is preferred over cloud previews because the animations run at full speed.

## Shipping a change

1. Work on a branch, never directly on `launch`.
2. Push the branch. Vercel posts a preview URL on the pull request; check it on a real phone.
3. Merging into `launch` publishes to lawrencezheng.com.

Ask Lawrence before pushing, opening a PR or merging.

## Rules

- **Styling:** follow `docs/design-system.md`. Use the `.type-*` classes and color tokens; no raw text sizes or new hardcoded hex values.
- **Responsive:** check every changed page at 375, 768 and 1280px before calling it done. Nothing should scroll horizontally on a phone.
- **Copy:** use the `portfolio-copy` skill (`.claude/skills/portfolio-copy/`). Every claim about Lawrence's work must come from his own materials; if a fact is missing, ask him rather than write it.
- **Gated pages:** unfinished case studies are hidden in `middleware.ts` or soft-gated via `lib/case-study-access.ts`. Keep that intact when editing them.

## Figma to code

Lawrence sketches in Figma at **low to mid fidelity**. A frame is a description of structure and content, not a visual spec.

- When given a Figma link, read the frame for layout, hierarchy and copy, then build it with this repo's components, `.type-*` classes and tokens. Don't copy Figma's raw colors, fonts or pixel values.
- Map Figma text roles to the nearest `.type-*` class by hierarchy, not by size.
- If a frame implies a component that doesn't exist yet, say so and propose one before building it.
- Lawrence's Figma account is on a Starter plan with few Figma tool calls per month: read a frame once, and ask for a specific frame link rather than browsing the file.

## Where context lives

| What | Where |
|---|---|
| Code, design system, skills | This repo |
| Career facts, voice profile, LinkedIn posts, applications, admired portfolios | Claude project files: `career/` |
| Resumes, case study text, evidence images | Claude project files: `reference/` |
| Archive of the 2023–2024 Webflow site with original-resolution assets | Claude project files: `webflow-archive/` |

In a Claude project thread these are at `/mnt/project-files/`. In a local Claude Code session they aren't on disk; ask Lawrence to paste what's needed or do copy work from the project.

## Known issues

- `/3m`: below the `md` breakpoint (768px) the interactive prototype is swapped for a static image that links out to the demo (`app/3m/page.tsx`, around line 218).
- `typescript.ignoreBuildErrors` and `eslint.ignoreDuringBuilds` are on in `next.config.mjs`, so `pnpm build` won't catch type errors. Run `pnpm exec tsc --noEmit` for a type check.
