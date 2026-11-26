# Anushka Sandaruwan Gunawardhana — Developer Portfolio

A responsive, static software engineering portfolio built with HTML, CSS and vanilla JavaScript. Hosted via the existing GitHub Pages workflow.

**Live site:** [Developer portfolio](https://code-slsanduwacreation-io.github.io/portfolio/)

## Project structure

| File | Responsibility |
| --- | --- |
| `index.html` | Semantic page layout, project case studies and professional links |
| `style.css` | Responsive layout, theme tokens and motion preferences |
| `script.js` | Theme persistence, mobile navigation, project filters and scroll reveals |
| `.github/workflows/static.yml` | Static GitHub Pages deployment |



## Features
- Developer-focused hero, technical project case studies and conceptual architecture diagrams
- Project category filters, mobile navigation, persistent light/dark theme
- Keyboard focus styling and reduced-motion support
- Real professional profile links; no simulated contact submissions
- Private business source code, personal contact details and confidential brand URLs are intentionally excluded

## Run locally
Open index.html in a browser, or serve the directory with a local static web server. No dependencies or build step are required.

## Deployment
The existing GitHub Actions workflow deploys main to GitHub Pages.

Project details describe documented or reported implementations, not independently certified production deployments. Analytics are combined reported figures without a confirmed reporting period.


## Local quality checklist

No package installation is needed. For a local HTTP preview, if Python is installed, run `python -m http.server 8000` in the repository root and open `http://localhost:8000`.

- Check desktop and narrow mobile layouts; verify the navigation menu and project filters.
- Verify light/dark theme persistence, keyboard focus, expandable case studies and reduced-motion behavior.
- Check portfolio and LinkedIn links and ensure all sections remain readable with JavaScript disabled where practical.
- Inspect the GitHub Actions deployment result and the published page after updating the main branch.

## Content maintenance

Keep project descriptions aligned with the CV and actual implementation. Label conceptual architecture illustrations as such; do not present them as screenshots. Do not publish original business names, account identities, credentials, private repository details or a CV containing private contact information. Contact links replace a simulated contact form. Deployment and browser checks must be verified independently for each revision.

## Interactive public demos

[Developer Lab](https://code-slsanduwacreation-io.github.io/portfolio/demos/) provides four standalone browser-based demos with synthetic data. See [demo documentation](demos/README.md) for features, local testing and limitations. No private project code or live credentials are needed.

## Studio visual system

The portfolio adds an original IDE-inspired visual layer (`studio.css`) and interactive behavior (`studio.js`): editable-view code tabs (illustrative snippets), conceptual animated architecture, pointer glow, keyboard quick navigation, and an honest planned-learning section. The Developer Lab retains its separate interface and source. No external animation library or credentials are required. Browser smoke testing is still required after deployment.

## Public web CV

[View the HTML CV](https://code-slsanduwacreation-io.github.io/portfolio/cv/). Standalone semantic HTML, responsive IDE-inspired layout, shared theme preference and A4 print stylesheet. Personal contact details and business identifiers are omitted. Original PDF and Word files are not published. Use the browser print dialog to save the public edition as PDF; pagination varies with browser settings.
