# tools

A collection of small browser-based tools, published as a GitHub Pages website.

## Layout
- `index.html` — main directory.
- `assets/` — shared directory and utility styling.
- `letterboxd/` — public Letterboxd checkers and their documentation.
- `miscellaneous/` — local utilities.
- `.nojekyll` — serve files without Jekyll processing.

## Tools
### Letterboxd
- [Follow checker](letterboxd/followcheck.html) — compare public following lists and account relationships.
- [Review stats](letterboxd/reviewstats.html) — explore public review statistics and dates.
- [Tag checker](letterboxd/tagchecker.html) — find films by diary tags and watched dates.
- [Rating disagreement](letterboxd/ratingdisagreement.html) — compare ratings with available film averages.
- [Review ranks](letterboxd/reviewranks.html) — rank public reviews using available data.
- [Follow ranks](letterboxd/followranks.html) — rank public account following and follower statistics.
- [Review supporters](letterboxd/reviewsupporters.html) — scan public review likers and supporter lists.
- [Frequent supporters](letterboxd/frequent-supporters.html) — console script for use on Letterboxd; not a standalone username-only checker.

### Miscellaneous
- [Folder cleaner](miscellaneous/folder-cleaner.html) — select a local folder to find exact duplicate files and similar filenames. Read-only; no uploads or deletion.

## Add a tool
Upload its HTML file into the appropriate folder, add a card to that folder's `index.html`, and add a link and description to this README. Use a short lowercase filename with hyphens. Keep private files, passwords and API keys out of the repository.

## Limitations
Letterboxd checkers depend on public page availability and browser cross-origin restrictions; hosting does not guarantee successful scans. Some may need a relay already configured in their source. The console tool runs only on Letterboxd. The folder cleaner reads only files explicitly selected by the user and does not delete them.
