Rush usage — timeline monorepo

Purpose
- Quick, practical guide for working with Rush in this repository.

Prerequisites
- Node.js (supported LTS version for this repo). Use `node --version` to check.
- pnpm: Rush typically uses pnpm as the package manager. If pnpm is required locally, install it globally or let Rush manage it.
- Git and access to the repo remote (origin).

Initial setup (clone and install)
1. Clone the repo and checkout `main`:

   git clone <repo-url>
   cd timeline
   git checkout main

2. Install repository dependencies and ensure the lockfile is honored:

   rush update

Notes:
- Use `rush update` after you change package.json files, workspace dependency versions, or when first cloning the repo.
- If you only want to install strictly according to the lockfile (no lockfile updates), use:

   rush install

Common Rush commands
- Build the repo (incremental builds are managed by Rush):

   rush build

- Rebuild everything from scratch (ignore caches):

   rush rebuild

- Clean install / purge local temp files (useful if installs are corrupted):

   rush purge

- Run a package-local npm script from the repo root (if `rushx` is available):

   rushx <script>

  Example: `rushx test` runs the `test` script defined in the current package's package.json when executed from that package directory.

Working on a single package
- Change into the package folder and run its scripts directly (safe and simple):

   cd apps/example-timeline
   pnpm install
   pnpm test
   pnpm run dev

- After you add or change dependencies for a package, run `rush update` from the repo root so Rush updates the common shrinkwrap and installs dependencies consistently.

Testing
- Run tests for a single package by `cd`ing into it and running its test script with `pnpm test`.
- For repository-wide tests, run package-specific scripts or set up a CI step that invokes tests in the workspace packages.

Adding dependencies (high level)
- Prefer adding dependencies using your preferred method then run `rush update` from the repo root.
- If your change modifies inter-package dependencies, ensure `rush update` and `rush build` succeed before opening a PR.

CI, builds, and PRs
- CI should run `rush install` or `rush update`, then `rush build`, and the relevant test commands for changed packages.
- When opening a PR, base it on `main` and ensure `rush build` and tests pass locally before pushing.

Troubleshooting
- If installs or builds behave oddly, try:

   rush purge
   rush update
   rush rebuild

- If you see inconsistent node_modules or lockfile problems, double-check that you're on the expected `main` commit and re-run `rush update`.

Helpful tips
- Keep changes small and run `rush build` frequently to catch dependency or build graph problems early.
- When changing workspace dependency versions, include a note in the PR explaining why the change was needed.
- If you plan to publish packages, follow this repo's release/changelog policies (ask if you want me to add a `RELEASE.md`).

Want me to also:
- Create a short `CONTRIBUTING.md` that references this `RUSH.md` and `BRANCHING.md`?
- Create the branch and open a PR containing this file? If yes, give the branch name to use.
