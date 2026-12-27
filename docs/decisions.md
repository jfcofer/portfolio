# Decisions

One entry per decision that would be costly to undo. When one changes, edit its entry; Git keeps
the old text.

**One main address (2026-12-26).** `jfcofer.com` is the site and `jfcofer.dev` redirects to it. Two
sites would split search ranking and double the work.

**The CV and project write-ups live here; projects do not (2026-12-26).** Each project keeps its own
repository. This one holds a short write-up and links, never copies of code or docs.

**Static Astro, deployed as a folder (2026-12-26).** Pages need no server, so there is no Cloudflare
adapter. `cf build` produces no deployable output for a static Astro site; `cf deploy dist` does.

**One route per page for all languages (2026-12-26).** `src/pages/[...locale]/` builds every page in
every language, so a translation cannot be forgotten. English has no prefix.

**The CV page is the only source of the PDF (2026-12-27).** `scripts/render.ts` prints `/cv` in each
language after every build. The PDF is never committed or edited, so the two cannot differ.

**The home page is a drawn desk, and its cross never moves (2026-12-27).** Each object
is a part of the owner's life, such as music or teaching, and the projects are told inside it. Faith
is at the center: every object answers a touch, the cross stands still, nothing
covers it and the light falls on it. The objects are SVG and not a 3D scene, which would be slower,
harder to use on a phone or with a screen reader, and less like something made by hand.

**TypeScript stays on 6 (2026-12-26).** `@astrojs/check` does not support 7. Move when it does, and
remove the exception in `.github/dependabot.yml`.
