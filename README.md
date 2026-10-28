# Cedric — Developer Portfolio

A terminal-inspired, responsive portfolio for showcasing software projects. It uses plain HTML, CSS, and JavaScript; there is no build step or dependency install.

## Preview locally

Open `index.html` in a browser, or run `python -m http.server 8000` from this directory and visit http://localhost:8000.

## Personalize before publishing

Replace the sample contact information in `index.html` and `main.js`:

- `your.email@example.com`
- Replace `yourname` with your LinkedIn profile name. The GitHub link uses the IDLink repository owner found in its local Git configuration.
- Add a public WalletCore repository URL if you publish that project.
- Update the displayed name if needed.
- Add a real résumé before adding a résumé download link.

The project descriptions are based on the IDLink and WalletCore repositories in the workspace. IDLink is described as a multi-tenant identity platform using NestJS and Ory Hydra for OAuth 2.0 / OpenID Connect. WalletCore is an early fintech backend foundation with a Spring Boot API and a PostgreSQL, Redis, and Kafka development stack.

## Publish

For GitHub Pages, push the site files to a repository and choose **Settings → Pages → Deploy from a branch**. Netlify can also deploy this static folder directly.

## Files

- `index.html` — page content and metadata
- `styles.css` — layout, colors, responsive rules, and print styles
- `main.js` — small interactions and the demo terminal
- `assets/favicon.svg` — browser icon

