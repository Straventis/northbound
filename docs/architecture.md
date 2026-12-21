# Learner accounts and course assignments

This repository is prepared for a staged learner portal. Google sign-in and the private tutor admin area are future work; no login, account database, or assignment service is active in this initial static version.

## Product behavior

- Anyone can browse the public subject directory and free lessons without an account.
- Learners can optionally sign in with Google to see course work assigned to their account.
- A tutor-only admin page lets the site owner assign lessons or course material to a learner.
- A learner can see only their own assignments. The admin page and assignment APIs require an administrator role.
- Lessons stay in the canonical subject folders. Platform mappings point to those lessons instead of copying them.

## Staged implementation

### Phase 1: public library

Use `data/subjects.json` as the subject catalog and add Markdown tutorials under `subjects/<area>/<subject-id>/tutorials/`. Register each public guide in `data/tutorials.json` under its pathway. The build copies the registered sources to the static site. Keep all content safe to publish. Store platform-specific wording and labels under `platforms/`.

### Phase 2: Google sign-in

Add server-verified Google OpenID Connect authentication over HTTPS. Store the Google client secret only in the hosting provider's secret store. Validate issuer, audience, signature, expiry, and nonce on the server. Use the provider's stable subject identifier as the account key; do not use a submitted email address as proof of identity.

Allow any verified Google account to create a learner profile. Do not grant admin access based on a public sign-up or a client-side flag. Seed the tutor-admin role through a protected server-side setup action.

### Phase 3: assignments and admin

Add a small private database, such as Cloudflare D1, for user roles, assignments, and completion state. Keep lesson files in the repository as versioned content. Store an assignment as a reference to a lesson ID, learner ID, optional course grouping, and assignment state. Read and write assignments only through authenticated server routes that check the learner ID or admin role on every request.

Build `/admin` after the API exists. Admin actions should select a learner, subject, and lesson, then save an assignment. The learner area should show only that learner's assigned material. Do not place credentials, private student records, or unpublished personal notes in the repository.

## Hosting path

Keep GitHub as the source repository. A static host can serve the public site at no cost within its free tier. When the account and assignment phases begin, deploy a Worker-backed version with a free-tier database or another no-cost backend that meets the same access checks. Confirm current provider limits before turning on accounts; the repository itself does not depend on a paid service.

The static site can be hosted independently from the backend. The custom domain can later point at the selected host after the DNS record is set at the domain provider.

## Data boundaries

- Public: subject names, reusable tutorials, and non-sensitive platform mappings.
- Private: Google account identifiers, learner profiles, assignments, and completion records.
- Secrets: OAuth credentials and signing keys, held by the host only.

Never commit private learner data or OAuth secrets. Keep public tutorial content separate from the learner's private assignment list.
