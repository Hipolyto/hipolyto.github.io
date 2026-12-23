# Hipolyto Obeso · Personal website

Website: https://hipolyto.github.io/

An English portfolio with dark cards and teal accents, focused on AI engineering, .NET, and Azure. It does not list employers or clients.

## Editing

- `index.html`: introduction, skills, contact links, and project descriptions.
- `styles.css`: responsive layout, colors, and interactive states.
- `script.js`: local/UTC clocks, accent toggle, and project dialog opener.
- `assets/hipolyto.jpg`: portrait from Hipolyto’s public GitHub profile.
- `favicon.svg`: site icon.

LinkedIn and email links use the contact details in the owner’s CV. The email card opens the visitor’s email application; the site does not send messages itself. Keep the icon links, visible email, and contact card destination consistent when editing.

Project descriptions are general summaries. The original CVs, employer names, internal information, and client metrics are not published. Repository links lead to the public GitHub profile; not every described project has a public repository.

## Preview and publishing

Run `python3 -m http.server 8000` from the repository root and open `http://localhost:8000`.

GitHub Pages publishes from the root (`/`) of `main`. `.nojekyll` keeps publishing static, without build steps or external packages. Clocks, the accent toggle, and the project dialog require JavaScript; profile and contact links remain available without it. `script.js` uses element IDs defined in `index.html`; keep them consistent when editing these features. Clock labels and formatting use English, with a 24-hour display.

The stylesheet and script URLs include a release version so returning visitors receive the matching assets. Update that version in `index.html` when changing these assets.

## Application links

`404.html`, `deeplinks.html`, and `.well-known/` retain their existing purpose. Preserve them when updating the personal homepage.
