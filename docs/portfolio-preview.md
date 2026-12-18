# Portfolio preview
GitHub Pages serves only the preview directory: fictional procedures, category filters, search and procedure details. No server, accounts, credentials, organization data or actual authorization are included. This is not a production deployment or a replacement for the planned React/Node/PostgreSQL application. The preview deliberately uses dependency-free HTML/CSS/JavaScript so it can be hosted on Pages without a build step.

To run locally, serve the preview directory with any static HTTP server, e.g. python -m http.server 8000 --directory preview. Run npm test from the root for search and domain tests. Browser accessibility and E2E checks remain future work.

In repository Settings > Pages choose GitHub Actions. The Pages workflow deploys only from main after tests pass. It can also be started manually from Actions on main. Check the deployment job for the published URL.
