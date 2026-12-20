# True North, Coaching by Straventis

GitHub repository: `northbound`.

A standalone learning library and reusable tutoring-content repository. The first subject catalog is based on the subject names in the supplied Wyzant profile export. It is organized around canonical subject IDs so the same lesson can be reused across Wyzant, Superprof, Varsity Tutors, The Homeschool Mom directory, Tutor.com, and other platforms.

## Repository map

- `data/subjects.json` is the shared subject registry. Keep stable IDs here and group them by area.
- `subjects/<area>/<subject-id>/tutorials/` is the home for reusable Markdown lessons under each subject.
- `platforms/` contains platform display-name mappings. Marketplace-specific labels and links go here; lesson text stays in `subjects/`.
- `platforms/candidates.json` notes additional services under consideration without implying enrollment.
- `templates/tutorial.md` is the shared lesson format.
- `index.html` and `subjects.html` are the public learning library and subject directory.
- `docs/architecture.md` describes the later learner-account and tutor-admin framework.

## Preview locally

Serve the project root with any static HTTP server and open `index.html`. The tutorial search, category filters, guide dialogs, and subject directory run in the browser.

## Hosting

The public site is published with GitHub Pages at [True North, Coaching by Straventis](https://straventis.github.io/northbound/). Pushes to `main` run `.github/workflows/deploy-pages.yml`, which builds the static site into `dist/` and deploys it. Run `node scripts/build.mjs` to build locally.

The learner login and assignment dashboard described in `docs/architecture.md` need a small backend. The current static site does not authenticate users or store assignments.

A custom domain can be added later through the repository's Pages settings and your DNS provider. `truenorth.straventis.com` is not configured here.
