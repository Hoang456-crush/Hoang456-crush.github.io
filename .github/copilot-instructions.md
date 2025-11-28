# Copilot instructions for Hoang456-crush.github.io

This repository is a simple, static portfolio site built with plain HTML, CSS and vanilla JavaScript. There is no build pipeline or server-side code; the site is meant to be hosted as static content (e.g., GitHub Pages). Use these instructions to help AI-assisted edits be efficient and safe.

## Quick architecture / big picture
- Single-page static website implemented in `index.html` using several `article` sections (About, Resume, Portfolio, Contact).
- Styles are in `css/style.css` and interactive logic is in `js/script.js`.
- Images and media live in the `images/` directory.
- The page is designed for client-side interactions driven by `data-*` attributes (see the note on data attributes below).

## Important files to know
- `index.html` — The full site markup. All content (profile, projects, skills, experience) lives here.
- `css/style.css` — Visual style rules and layout (responsive behavior is here).
- `js/script.js` — All front-end behavior: toggling sidebar, modal for testimonials, filters, and simple form validation.
- `images/` — Image assets, icons and project thumbnails.
- `index.txt` — Template / content cache used as a reference; not part of the running site.

## Key data-attribute patterns (CRITICAL)
The JS code uses `data-*` attributes as its primary API for interactivity. Keep these attributes unchanged or update both JS and HTML together.
- `data-sidebar`, `data-sidebar-btn` — toggle sidebar visibility.
- `data-testimonials-item`, `data-modal-container`, `data-modal-close-btn`, `data-overlay` — testimonial modal controls.
- `data-select`, `data-select-item`, `data-selecct-value` — filter select control (note the spelling `data-selecct-value` is intentional; change both HTML and JS if you rename it).
- `data-filter-item` with `data-category` — used for portfolio filtering.
- `data-form`, `data-form-input`, `data-form-btn` — contact form validation is tied to `form.checkValidity()`.
- `data-nav-link`, `data-page` — navigation toggles pages. The nav button inner text (lowercase) must match `data-page` values to switch pages.

If creating new interactive elements, follow the same `data-*` naming pattern and use the `active` class as a boolean toggle for visible/hidden state.

## Common quick tasks & examples
- Add a new portfolio project: in `index.html` add a new `li.project-item` with:
  - `data-filter-item` and a `data-category` (e.g., `routers`, `firewall`, `aws`).
  - include the `IMG` inside `figure.project-img` and keep the `project-title` text.
  - Use a link to the project repository or hosted demo.

- Add a new skill: add another `li.skills-item` in the `ul.skills-list` and set the `data value="NN"` and the `.skill-progress-fill` inline `style="width: NN%;"`.

- Fix the CV download button: the current `Download-CV` links to a local Windows path (`F:\...pdf`). To make it portable, add the file inside the repo (e.g., `docs/HoangCV.pdf` or `assets/HoangCV.pdf`) and use a relative URL in the `href`.

- Fix common typos that affect behavior:
  - `target="_bank"` should be `target="_blank"` for external links.
  - `button1` is an invalid element; change it to `button` and update styling accordingly.

## Local development & debugging
- No build step required. Use a static server to preview local changes:
  - Python 3: `python -m http.server 8000` (run inside repo root, PowerShell example)
  - Node (npx): `npx http-server . -p 8000`
  - Or use the VS Code "Live Server" extension.
- Open browser DevTools (F12) to inspect the elements referenced by `data-*` and to step through `js/script.js`.
- To add debug output, insert `console.log()` statements in `js/script.js` next to selectors or event handlers.

### Troubleshooting: "Can't open local web" ✅
If you can't open the site locally, follow these quick checks in order:

- 1) Start a local static server from the repository root:
  - Python 3: `python -m http.server 8000` (if Python is installed)
  - Node (npx): `npx http-server . -p 8000` (if Node is installed)
  - VS Code Live Server: Install the extension and click `Go Live` in the status bar.

- 2) If the `python` or `node` commands return "not found":
  - For Python, download from https://python.org or use `winget install Python.Python.3` if you have winget.
  - For Node, download the Node.js installer (LTS) or install via `winget install OpenJS.NodeJS.LTS`.

- 3) Open your browser at `http://localhost:8000` and check DevTools (F12):
  - Console tab: look for `404` or script loading errors.
  - Network tab: look for failing requests (e.g., absolute paths such as `F:\...` or blocked CDNs).

- 4) Common reasons the site may not render correctly:
  - You opened `index.html` directly as `file://` and a specific resource requires a server. Start a local server instead.
  - Python / Node not installed on the machine.
  - Local firewall blocking the port (try another port if so, e.g. `8001`).
  - Resources with absolute Windows paths (e.g., `F:\...`) cause broken links — these were replaced with `docs/HoangCV.pdf` in this repository.

- 5) If you still see a blank page, check `js/script.js` for runtime errors (invalid selectors or exceptions stop execution) — these appear in the console. If an error occurs while reading `data-*` attributes, verify the attributes are not renamed.

- 6) If you need assistance: paste the command output and browser console logs here and I’ll guide you through the fix.

## Deployment & hosting
- This repository is ready for static hosting (GitHub Pages). Ensure relative URLs for assets and CV are correct (no absolute Windows paths).
- Ionicons and Google Fonts are included via CDN. If an offline environment is required, vendor these files into `images/`/`css/` and update references.

## Conventions & patterns
- Interactivity is intentionally implemented via `data-*` hooks + toggling a shared `active` class — do not switch to a JS framework without a plan to migrate both markup and script.
- Keep the DOM API usage consistent (prefer `document.querySelector` with `data-*` attributes). When adding new interactions, follow the same pattern (selectors + event listener registration in `js/script.js`).
- When renaming `data-*` attributes, update both HTML markup and `js/script.js` to keep behavior intact (case-sensitive).

## Known quirks & actionable TODOs
- `index.txt` contains the example template (not live content) and can be removed or used as a content reference.
- `Download-CV` used a local absolute path; it has been replaced with a repository-relative file at `docs/HoangCV.pdf` (placeholder added).
- `data-selecct-value` is misspelled in both HTML and JS — you can keep it, or fix both sides together.
- `target="_bank"` is a typo — update to `_blank` for external links.
- `button1` HTML element is not standard — it was replaced by the anchor styled with `class="download-cv-btn"` (e.g., `<a href="docs/HoangCV.pdf" class="download-cv-btn">My CV</a>`). CSS now styles `.download-cv-btn` while keeping `button1` selectors for backward compatibility.

## When making PRs
- Small visual content changes: a single commit on `main` is usually OK (depends on owner/team preferences).
- Behavioral changes (JS or markup affecting `data-*` attributes): use a feature branch and include a short PR summary that lists changed attributes and why.

---

If anything is unclear or you prefer a different tone (more strict rules vs flexible), tell me which sections you'd like expanded or tightened and I’ll iterate. 