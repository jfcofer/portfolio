# AGENTS.md

Personal site and CV of Juan Francisco Fernández, in English and Spanish, at https://jfcofer.com.
This is the only instruction file, for every AI agent. Do not add one for a specific tool.

## Commands

| Command           | Use                                                               |
| ----------------- | ----------------------------------------------------------------- |
| `pnpm install`    | Set up, including Node and the git hook                           |
| `pnpm dev`        | Local server                                                      |
| `pnpm verify`     | **The gate.** Must pass before you call anything done             |
| `pnpm format`     | Fix formatting                                                    |
| `pnpm check:live` | Compare the real domains with `infra/domains.ts`; changes nothing |

The build and the browser tests need Chromium once: `pnpm exec playwright install chromium`.

## Map

- `src/i18n/index.ts`: languages, URLs and all interface text.
- `src/content/cv.ts`: every fact about the owner, once.
- `src/content/stories.ts`: the stories and their addresses; each has one Markdown file per language
  beside it.
- `src/components/desk/`: the desk, one file per drawn object. Replace a file to redraw it.
- `src/components/play/`, `src/scripts/`: what visitors can play with, and all browser code.
- `src/pages/[...locale]/`: one file per page, built once per language.
- `src/layouts/`, `src/styles/`: the page shell, the design tokens and all motion.
- `scripts/render.ts`: makes the CV PDF and the link previews from the pages, after each build.
- `public/`: files served as they are, including the security headers in `public/_headers`.
- `infra/domains.ts`: how both domains must look from the outside.
- `cloudflare.config.ts`: the Worker that serves the site.
- [docs/infrastructure.md](docs/infrastructure.md): how hosting fits together, and recovery.
- [docs/decisions.md](docs/decisions.md): lasting decisions and their reasons.

## Rules

1. **One fact, one home.** Link to it; never copy it. Versions live in `package.json`, commands
   above, domain facts in `infra/domains.ts`.
2. **Delete what you replace** in the same change: code, text, styles, dependencies and docs. No
   `old`, `v2` or commented-out copies. Git keeps the history.
3. **Docs change with the code they describe.** Do not add Markdown files; `pnpm verify` rejects
   them. Open work goes in GitHub Issues, not in a file.
4. **Check current official docs** before using an API, a setting or a version. Do not rely on
   memory.
5. **Every page and text exists in both languages.** Write natural Spanish, not a literal
   translation.
6. **Never invent facts about the owner.** Dates, jobs, results and quotes come from the owner.
7. **This repository is public.** No phone numbers, home address, client data or secrets.
8. **Fix the cause of a failing check.** Do not skip tests, silence rules or use `--no-verify`.
9. **JavaScript must earn its place.** Use it only for what CSS cannot do. Pages must work without
   it, and `tests/site.spec.ts` holds the size budget. The content security policy blocks inline
   `style` attributes and anything from third parties; keep it that way.
10. **Accessibility is a requirement:** WCAG 2.2 AA, from 320 px wide, in light and dark.
    Nothing moves when the visitor asks for reduced motion.

## Changes

- Work on a branch and open a pull request. `main` is protected and deploys by itself.
- Commit messages follow [Conventional Commits](https://www.conventionalcommits.org/).
- Record a decision in `docs/decisions.md` only if undoing it later would be costly.
- Ask the owner before changing DNS, Cloudflare settings, dependencies' major versions or
  published personal facts.
