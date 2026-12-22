# rylezamayla.github.io

Joshua Ryle Zamayla Bracho's developer portfolio: one scrolling landing page
in frosted glass, plus readable, shareable case-study pages. Every project
claim links back to the commit or build that supports it.

## Stack

- React 19 and React Router 7 in pre-render mode, built with Vite. Every page
  is written to its own HTML file at build time (`ssr: false`), so the site is
  fully static, direct links and refreshes work on GitHub Pages, and search
  engines see each page's full text.
- TypeScript throughout. No backend, database or runtime git access.
- Fonts are self-hosted: Inter (headings and body) and JetBrains Mono (small
  labels and code), both under the SIL Open Font License.
- No pixel art: icons are simple inline SVG line drawings, and the portrait
  is a real image (`public/profile.webp`).

## Running it

Requires Node.js 22 or newer.

```bash
npm install
npm run dev        # local development server
npm test           # content integrity checks
npm run typecheck  # TypeScript
npm run build      # static site in build/client
npm run preview    # serve build/client the way GitHub Pages does (port 4173)
```

## Where things live

| Path | What it is |
| --- | --- |
| `app/content/` | All site content: projects, milestones, skills, highlights (`achievements.ts`), profile. Edit here, not in components. |
| `app/content/certifications.ts` | Credly badges, shown under About and printed on every resume and the CV. Add one here (image in `public/badges/`), then run `npm run resume -- --publish`. |
| `app/components/` | Presentation only. |
| `app/routes/` | Pages: home, project index, project case study, not-found. |
| `tests/content.test.ts` | Fails the build if a skill or achievement points at a milestone that doesn't exist, commit counts stop adding up, an internal name leaks into content, or the email address is stored whole. |
| `scripts/postbuild.mjs` | Copies React Router's SPA fallback to `404.html` so unknown URLs get a styled 404. |
| `scripts/serve.mjs` | Local server that mimics GitHub Pages for checking a build. |

## The home page

One continuous scroll in six sections (`app/components/Landing.tsx`): the
hero, About, Work, Skills, Highlights and Contact. Their ids (`top`, `about`,
`work`, `skills`, `highlights`, `contact`) are listed in `app/lib/sections.ts`,
which also drives the header's "you are here" highlight.

### The look

Dark ink with slow, blurred light drifting behind it (`.aurora` in
`root.tsx`), and every surface a frosted pane on top (`.glass`: translucent
fill, `backdrop-filter` blur, a hairline edge). Visitors who ask their system
for less transparency get solid panes instead. Styles live in three files:

- `app/styles/global.css`: tokens, glass, header, footer, buttons and the
  projects and case-study pages.
- `app/styles/home.css`: the home page, the skill web and its connected view.
- `app/styles/illustrations.css`: the invented app screens for company
  projects and the product tiles in project lists.

Content is all in the static HTML. Sections rise into place as they arrive
(`useReveal`), but only once JavaScript is running and motion is on, so
nothing is ever stuck invisible.

### The skill web and its hidden view

- `app/content/skills.ts`: every skill, its verified milestones (one level
  each, up to 5) and `links` to the skills it was used with. A test fails if
  any milestone backs no skill, so new work can't be added without the tree
  noticing. `secretSkills` are self-reported hobbies for the hidden Hobbies
  branch and are kept apart from the evidence rules.
- `app/lib/skillGraph.ts`: lays the web out deterministically (branch islands,
  no overlapping labels, tested), finds paths between skills and arrow-key
  neighbours. `SkillTree.tsx` is the interface: each skill is coloured by its
  branch and sized by its level; hover, click, trace a path, surprise me.
- Visit every skill (or type the Konami code anywhere on the home page) to
  unlock the Hobbies branch and open "Everything, connected"
  (`SkillGlobe.tsx`): the page frosts over, you wipe the glass
  clear (or press "Clear the glass", or Enter), and behind it the whole web
  turns slowly as a globe, with the two hobby skills glowing gold at its core.
  Drag to turn it, click a skill (or press Space) to send a signal along its
  links. Every link a signal crosses stays lit, so you can see what's left,
  and draws the next stroke of a 3D coffee cup inside the globe (the outline
  lives in `cupLines()`). Light all 66 and the skills fold onto the cup. The globe also sends quiet signals of its
  own while you watch, and those don't count.
- Sound is on by default (muting is remembered in localStorage) and synthesised in the browser by
  `app/lib/globeAudio.ts`, so there are no audio files: a soft pad, a glass
  squeak while wiping, a tuned chime per skill, and air that rises as the globe
  spins.

### Highlights

`app/lib/highlights.ts` attaches each achievement's milestones. How strongly a
highlight is backed is simply how many milestones point at it (none =
self-reported, 1-2, 3, or 4+). `Highlights.tsx` adds filters, sorting and
expandable proof.

## Animation

Every animation is gated on one class, `motion-on`, on `<html>`. An inline
script in `app/root.tsx` sets it before first paint from the visitor's saved
choice, falling back to their system's reduced-motion setting. The footer's
"Pause animations" button flips it and remembers the choice (WCAG 2.2.2).
Scroll-triggered effects (`app/hooks/useReveal.ts`) only hide content once
JavaScript is running and motion is on, so nothing is ever stuck invisible.

Easter egg: the Konami code on the home page opens "Everything, connected".

## Adding a project

1. Add a `Project` object to `app/content/projects.ts` with its phases and
   milestones. Give each milestone a unique `id` and an honest `verification`.
2. Add its snapshots to `app/content/snapshots.ts`. Personal projects use real
   screenshots (images in `public/snapshots/<slug>/`); company projects use
   illustrations built from blocks, never real screens.
3. Add a product tile for the project lists to `thumbs` in the same file.
4. Point any relevant skills in `app/content/skills.ts` at its milestone ids.
5. Run `npm test`. Pre-rendering picks the new page up automatically.

## Resume

The site offers three one-page resumes at `/resume`, one per target role (Systems
Integrator, AI Implementation, Full-Stack & Mobile), as tagged PDFs and as web pages
with a version switcher, plus a full curriculum vitae in the same design. The header, hero, contact panel and footer link to that page
(`profile.resume`). The first version is also copied to
`public/Bracho_Joshua_Ryle_Resume.pdf`, so the old address keeps working.

They are built from the site's own data with `npm run resume -- --publish`; see
`resume/README.md`. Every item ends with a short code that opens its case study at
`/r/<milestone>`, so links still work from a printed copy. The published files are
public, so they contain whatever contact details are printed on them.

## Deployment

Pushing to `main` runs `.github/workflows/deploy.yml`: install, content tests,
type-check, build, then publish `build/client` to GitHub Pages. No secrets or
environment variables are used, so nothing private can end up in the build.

One-time setup: in the repository's **Settings → Pages**, set **Source** to
**GitHub Actions**. The site is served from the root of
`https://rylezamayla.github.io/` because this is a user-site repository
(named `RyleZamayla.github.io`); see `vite.config.ts` if that ever changes.

## Content rules

- Company projects use generic titles and are described from commit history
  only. No internal names, client names, code or screenshots. Their snapshots
  are illustrations with invented data and are labelled as such.
- Personal projects show real screenshots only, captured on demo or sample data.
- Numbers must name their source. Self-reported figures say so.
