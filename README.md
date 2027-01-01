# Healthcare Technology Portfolio

Munyaradzi Chinorumba's healthcare technology portfolio, featuring three ProbeSyQ projects. It is a static site
published on GitHub Pages.

**Live site:** https://chinorumbam2000-ux.github.io/healthcare-technology-portfolio/

## Structure

| Page | Path | Content |
| --- | --- | --- |
| Homepage | `/` | Introduction, focus areas, target roles, and the three featured projects |
| Signal | `/signal/` | **Signal by ProbeSyQ — Outbreak Intelligence**, the MS Healthcare Technology capstone case study |
| ResolveDesk | `/resolvedesk/` | **ResolveDesk by ProbeSyQ — Healthcare Application Support & Incident Resolution Platform** |
| H-Analyze | `/h-analyze/` | **H-Analyze by ProbeSyQ — Healthcare Analytics Engineering & Decision Intelligence** |

Links to the site's older single-page Signal anchors (such as `#pitch-title`) are forwarded to the matching
section of `/signal/`.

Each application lives in its own repository. This site links to their live versions, to the source of
[signal-by-probesyq](https://github.com/chinorumbam2000-ux/signal-by-probesyq), and to the public documentation of
[resolvedesk-by-probesyq](https://github.com/chinorumbam2000-ux/resolvedesk-by-probesyq) and
[h-analyze-by-probesyq](https://github.com/chinorumbam2000-ux/h-analyze-by-probesyq), whose source is private. The
ResolveDesk screenshots and `assurance-summary.json`, the source of the figures shown, are unedited copies of the files in
that repository's `docs/` folder. The H-Analyze screenshots are WebP crops of the public H-Analyze repository's `docs/screenshots/`, captured from
its live demo.

```text
index.html, signal/, resolvedesk/, h-analyze/   one HTML entry per page (index.html in each)
src/
  entries/      one per page; render.tsx mounts a page with the shared styles
  pages/        HomePage, SignalPage, ResolveDeskPage, HAnalyzePage
  components/   shared by every page: PageShell, SiteHeader, SectionNav, SiteFooter,
                ProjectCard, ActionButtons, Screenshot, ExternalLink
  home/         homepage copy and project cards
  projects/
    signal/       the Signal case study: its copy (signal.ts) and sections
    resolvedesk/  the ResolveDesk page: its copy (resolvedesk.ts), sections and screenshots
    hanalyze/     the H-Analyze page: its copy (hanalyze.ts), sections and screenshots
  site.ts       site-wide identity, page links and the project switcher
  styles.css    design tokens and styles
  __tests__/    page and section tests
```

Each project's links and copy live in its own module (`signal.ts`, `resolvedesk.ts`, `hanalyze.ts`); pages and
cards read from there.

## Development

Requirements: Node.js 24 LTS.

```bash
npm install
npm run dev         # local development server
```

## Testing and build

```bash
npm test            # unit tests (Vitest, Testing Library, jsdom)
npm run typecheck   # TypeScript
npm run build       # type-check and production build into dist/
npm run preview     # serve the production build locally
```

The build uses relative asset URLs, and links between pages are relative too, so it works from any GitHub
Pages path without configuration.

## Deployment

`.github/workflows/deploy.yml` tests, builds and publishes `dist/` to GitHub Pages on every push to `main`.

## Ownership

© 2026 Munyaradzi Chinorumba. All rights reserved.

ProbeSyQ™, Signal by ProbeSyQ™, ResolveDesk by ProbeSyQ™, and H-Analyze by ProbeSyQ™ are trademarks claimed by their owner.
