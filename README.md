# True North, Coaching by Straventis

GitHub repository: `northbound`.

A standalone learning library and reusable tutoring-content repository. The subject catalog began with the supplied Wyzant profile export and includes additional topics. Stable subject IDs let lessons be reused across tutoring platforms.

The public library features 34 introductory guides across ACT Prep, Calculus 101, Logic, Physics, Algebra, and Geometry. Each guide includes an explanation, worked example, and practice question with an answer.

## Repository map

- `data/subjects.json` is the shared subject registry. Keep stable IDs here and group them by area.
- `data/tutorials.json` organizes published guides into subject pathways and points to their Markdown sources. Add an entry here to include a new guide in the public library.
- `subjects/<area>/<subject-id>/tutorials/` is the home for reusable Markdown lessons under each subject.
- `platforms/` contains platform display-name mappings. Marketplace-specific labels and links go here; lesson text stays in `subjects/`.
- `platforms/candidates.json` notes additional services under consideration without implying enrollment.
- `templates/tutorial.md` is the shared lesson format.
- `index.html` and `subjects.html` are the public learning library and subject directory.
- `docs/architecture.md` describes the later learner-account and tutor-admin framework.

## Preview locally

Serve the project root with any static HTTP server and open `index.html`. The tutorial search, category filters, guide dialogs, and subject directory run in the browser. The build validates the tutorial catalog and copies its referenced Markdown files into `dist/`.

## Hosting

The public site is published with GitHub Pages at [True North, Coaching by Straventis](https://straventis.github.io/northbound/). Pushes to `main` run `.github/workflows/deploy-pages.yml`, which builds the static site into `dist/` and deploys it. Run `node scripts/build.mjs` to build locally.

The learner login and assignment dashboard described in `docs/architecture.md` need a small backend. The current static site does not authenticate users or store assignments.

A custom domain can be added later through the repository's Pages settings and your DNS provider. `truenorth.straventis.com` is not configured here.
