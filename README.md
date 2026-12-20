# Straventis Tutorials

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

The site works as static HTML, CSS, JavaScript, and JSON. The build output is `dist/`. A static host can publish the public lesson library from that folder. The learner login and assignment dashboard described in `docs/architecture.md` need a small backend, so the current static site does not claim to authenticate users or store assignments.

The custom domain `coaching.straventis.com` is not configured here; choose the final subdomain and add its DNS record with your domain provider before attaching it to a host.
