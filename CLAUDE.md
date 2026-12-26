# CLAUDE.md - Project Instructions

## Project
Build Brayan Chavarría's bilingual personal portfolio. Read `README.md`, `BRAND_GUIDELINES.md`, `ARCHITECTURE.md` and `CONTENT_INVENTORY.md` before substantial work.

The site combines professional, academic, technological and creative work. Visual direction: editorial + technological (palette below).

## Working principles
1. Inspect the repository before changing files.
2. Work in small, reviewable stages.
3. Explain the plan before broad or destructive changes.
4. Never overwrite user content without asking.
5. Never invent dates, roles, statistics, awards, institutions, results or contributions.
6. Treat the content inventory as provisional, not as proof.
7. Spanish is the initial source language; English must preserve factual meaning.
8. Never publish private information, credentials, participant datasets or unapproved photos.
9. Keep the site fast, responsive, accessible and maintainable.
10. Prefer simple solutions over unnecessary dependencies.
11. Never use em dashes or en dashes (long dashes) in any file, content, commit message or reply; use the normal hyphen (-) or rephrase. Brayan considers them a sign of AI-written text (rule set 2026-12-24).
12. Write portfolio content (bio, descriptions, alt text) in first person, like a personal blog (rule set 2026-12-24).

## Visual system
Use exactly (palette set by Brayan on 2026-12-25, replaces Forest Editorial):
- Primary dark `#163B43`
- Secondary `#426B70`
- Sand accent `#B9A58A` (decoration only on the background, never text)
- Background `#F3F0E8`
- Text `#242A2D`

Editorial + technological: clear hierarchy, whitespace, real photography, restrained interface details and subtle motion. Do not create a generic developer dashboard or use stock photos to represent Brayan's personal experiences.

## Technical rules
- Stack: Astro + TypeScript + Markdown. Plain CSS with custom properties for the site palette; no Tailwind CSS (decided 2026-12-24).
- Verify current official documentation and installed versions before configuring.
- Use plain Markdown for authored content; no MDX (decided 2026-12-24).
- Generate a static site suitable for GitHub Pages.
- Do not add a database, authentication, comments or backend without a clear requirement.
- Optimize images and use descriptive paths under `public/images/`.
- Do not add Git LFS or large binaries without discussing tradeoffs.
- Never commit secrets.

## Bilingual rules
- Spanish: `/`
- English: `/en/`
- Show language links only when equivalent translations exist.
- Do not publish unreviewed machine translations.
- Keep names, dates, numbers and claims consistent.

## Workflow for every task
1. Inspect relevant files.
2. State a concise plan.
3. Make the smallest coherent change.
4. Run relevant checks (build, type check, tests if configured).
5. Report changed files and actual check results.
6. Identify claims or content requiring Brayan's approval.

Never claim a build, test, deployment or feature succeeded unless it was actually run and verified.

## Initial task
Before full implementation:
1. Inspect repository and environment.
2. Verify current Astro and GitHub Pages deployment guidance.
3. Propose final structure and minimal dependencies.
4. Wait for Brayan's approval before initializing the app.
5. Build a first responsive homepage prototype using the site palette.
