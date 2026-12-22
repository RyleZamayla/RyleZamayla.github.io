# Tailored resumes

Three one-page resumes, one per target role, built from the same verified data as the site and offered at rlx-dev.com/resume:

| Track | Markdown | PDF (after a build) |
| --- | --- | --- |
| Systems Integrator | `resume-systems-integrator.md` | `dist/Bracho_Joshua_Ryle_Resume_systems-integrator.pdf` |
| AI Implementation Specialist | `resume-ai-implementation.md` | `dist/Bracho_Joshua_Ryle_Resume_ai-implementation.pdf` |
| Full-Stack & Mobile Software Engineer | `resume-fullstack-mobile.md` | `dist/Bracho_Joshua_Ryle_Resume_fullstack-mobile.pdf` |

The full curriculum vitae is built alongside them: `curriculum-vitae.md` and
`dist/Bracho_Joshua_Ryle_Curriculum_Vitae.pdf`. It has no one-page limit.

## Build

```sh
npm run resume              # Markdown, print HTML and PDFs
npm run resume -- --no-pdf  # skip the PDFs
npm run resume -- --publish # also copy PDFs and web versions into public/resumes/
```

`--publish` also copies the default version (the first in `app/content/resumes.ts`, now Systems
Integrator) to `public/Bracho_Joshua_Ryle_Resume.pdf`, so the
old address keeps working. Publish after every content change, then commit `public/resumes/`.
The tests fail if a version is missing there.

PDFs are printed by headless Chrome (or Brave). Set `CHROME=/path/to/browser` if it isn't
in the usual place. `dist/` is not committed.

## How the versions differ

Each version is its own pitch, not a reshuffle:

- **Feature section near the top:** Integrations Delivered (one line per system
  connected), AI & Automation Delivered, or Products Shipped.
- **Focused skills:** only the 15–20 that matter for that role.
- **Angle-specific bullets:** the same project told for that role, and an earlier-role
  line written for each track.

## The CV

`cv-content.mjs` holds only the CV's own wording: project bullets, academic projects, pre-professional
experience, education and honours. Jobs, contacts, the degree and badges come from `content.mjs`;
project names, dates and stacks, and the whole skills list, come from the site. The build stops if
a site project is missing from it. The home address stays out, because the file and the published CV
are public. List only referees who agreed to have their details online.

## The portrait and palette

`portrait.jpg` is a head-and-shoulders crop of the site's `public/profile.webp`, printed at the top
of every resume and the CV. The accent, ink and tint at the top of `print.css` are taken from it
(burgundy backdrop, charcoal jacket). If the site's portrait changes, crop the new one to 4:5, save
it over `portrait.jpg`, and revisit those colours.

## Editing

Change `content.mjs`, never the generated `.md` files. Credly badges are the exception: they come from
`app/content/certifications.ts`, shared with the home page. The build stops if:

- a bullet points at a project or milestone that doesn't exist on the site,
- a track lists fewer than 12 or more than 22 skills, or one twice,
- a track has no feature section of its own, or uses the same milestone twice,
- a bullet states a build duration ("in 12 days"),
- an internal system name appears,
- a skill has no resume label in `skillLabels`, or a bullet has no `lead`,
- a resume PDF runs past one page.

Each bullet starts with a bold lead-in and ends with a quiet grey code such as `↗ fo-mcp`; a key
line under the summary says codes open at `rlx-dev.com/r/<code>`. Clicked, a code goes straight to
`/projects/<slug>#<milestone>`; typed from a printed page, the site's `/r/<milestone>` route
redirects there. Either way the milestone is scrolled to and highlighted.

Accessibility: the PDFs are tagged with a heading outline; the web versions use real
headings, lists and descriptive link names, and print to the same single page.

Your phone number lives in `resume/private.json` (`{ "phone": "..." }`), which git ignores.
It is printed on the PDFs and web versions (including the published ones in `public/resumes/`,
as on the old resume) but kept out of the committed Markdown.
