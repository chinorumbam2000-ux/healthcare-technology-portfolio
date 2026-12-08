# Portfolio

Munyaradzi Chinorumba's healthcare technology portfolio: a static site for
GitHub Pages. It has three pages:

- `/`: the portfolio homepage, with an introduction, focus areas, target roles
  and the two featured projects side by side.
- `/signal/`: **Signal by ProbeSyQ — Outbreak Intelligence**, the MS Healthcare
  Technology capstone case study. Links to the site's old single-page section
  anchors (such as `#pitch-title`) are forwarded here.
- `/resolvedesk/`: **ResolveDesk by ProbeSyQ — Healthcare Application Support &
  Issue Resolution Platform**.

Each application lives in its own repository and is not part of this one; this
site links to them:
[signal-by-probesyq](https://github.com/chinorumbam2000-ux/signal-by-probesyq) and
[resolvedesk-by-probesyq](https://github.com/chinorumbam2000-ux/resolvedesk-by-probesyq).
ResolveDesk's copy follows the approved recruiter content in its repository
(`docs/portfolio-content.md`), and its screenshots are captures of its public demo.

## Status

- Portfolio homepage and ResolveDesk project page: added together, with Signal moved to `/signal/` unchanged.

The Signal case study was built one approved stage at a time.

- Stage 1, Try It Now: the live application, the source code and how to sign in to the demo.
- Stage 2, The Pitch: what Signal is, what the prototype shows, and my role.
- Stage 3, The Problem Worth Solving: the evidence (ASTP/ONC, 2024), a bar chart, the stakeholders and the motivation.
- Stage 4, Why Now: the evidence, today's surveillance landscape, where Signal fits, and AI governance.
- Stage 5, How I Built Signal: the intended architecture, the technology stack and the key design decisions.
- Stage 6, See Signal in Action: the narrated walkthrough, embedded from YouTube (privacy-enhanced domain, no autoplay).
- Stage 7, Proof It Works: software-test and release-check evidence, what testing changed, and what it does not prove.
- Stage 8, Responsible AI: where automation stops, the human-review flow, risks and controls, and what real-world AI deployment would require.
- Stage 9, Business Impact & What’s Next: potential value, implementation cost drivers, a proposed adoption path, current limitations and the roadmap.
- Stage 10A, About Me & This Project: about me, target roles and the skills the project demonstrates.
- Stage 10B, What I Learned & Credits: the reflection, the project credit, and the technologies and third-party resources used.
- Stage 10C, Sources & AI Use Disclosure: twelve APA 7 references, and how AI tools assisted the work.

## Structure

```
index.html                homepage entry       (src/entries/home.tsx)
signal/index.html         Signal page entry    (src/entries/signal.tsx)
resolvedesk/index.html    ResolveDesk entry    (src/entries/resolvedesk.tsx)
src/
  entries/                one per page; render.tsx mounts a page with the shared styles
  pages/                  HomePage, SignalPage, ResolveDeskPage
  home/home.ts            homepage copy, the project cards, old Signal anchors
  site.ts                 site-wide identity, page links, project switcher
  styles.css              design tokens and styles
  components/             shell parts shared by every page (PageShell, SiteHeader,
                          SectionNav, SiteFooter, ExternalLink, ProjectCard)
  projects/
    signal/               the Signal capstone case study
      signal.ts           its links and copy
      SignalCaseStudy.tsx its sections, in page order
      TryItNow.tsx        Stage 1
      Pitch.tsx           Stage 2
      Problem.tsx         Stage 3
      WhyNow.tsx          Stage 4
      HowIBuilt.tsx       Stage 5
      SeeItInAction.tsx   Stage 6
      ProofItWorks.tsx    Stage 7
      ResponsibleAI.tsx   Stage 8
      BusinessImpact.tsx  Stage 9
      AboutMe.tsx         Stage 10A
      ReflectionCredits.tsx  Stage 10B
      SourcesDisclosure.tsx  Stage 10C
    resolvedesk/          the ResolveDesk project page
      resolvedesk.ts      its links and copy
      ResolveDeskCaseStudy.tsx  its sections, in page order
      screenshots/        five captures of the public demo
  __tests__/
```

Each further project goes in its own folder under `src/projects/`, with its own
page under `src/pages/`, entry under `src/entries/` and HTML file, listed in
`vite.config.ts`.

## Commands

```
npm install
npm run dev         local development server
npm test            unit tests (Vitest, Testing Library, jsdom)
npm run typecheck   tsc -b --force
npm run build       type-check and production build into dist/
```

The build uses relative asset URLs, and links between pages are relative too,
so it works from a GitHub Pages user site or from a project repository's
sub-path without configuration.

## Deployment

`.github/workflows/deploy.yml` tests, builds and publishes `dist/` to GitHub
Pages on each push to `main`. It does nothing until the repository is pushed
to GitHub and Pages is set to deploy from GitHub Actions.

© 2026 Munyaradzi Chinorumba. All rights reserved.
ProbeSyQ™, Signal by ProbeSyQ™, and ResolveDesk by ProbeSyQ™ are trademarks claimed by their owner.
