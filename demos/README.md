# Developer Lab — public demo suite

[Open the interactive demos](https://code-slsanduwacreation-io.github.io/portfolio/demos/)

Independent browser-only demonstrations using fictional data. No private application source was reused. These examples illustrate workflows rather than full production systems.

| Demo | Working functionality | Explicit limitation |
| --- | --- | --- |
| Website Studio | Template generation from input, HTML escaping, sandboxed iframe, responsive preview and download | Deterministic mock of AI generation; no provider or API key |
| Commerce Operations | Search, filtering, order transitions, live metric calculation, reset | No backend, database or real payments |
| Workflow Console | Bounded task queue, slug conversion, keyword deduplication, JSON formatting and failure handling | No external account automation |
| Component Playground | Theme tokens, corner radius, spacing and button state | Browser-only component example |

## Run locally

From the portfolio repository root, run `python -m http.server 8000` (if Python is available), then visit `http://localhost:8000/demos/`. No dependencies or build step are required.

## Files

- `index.html`: semantic interface and demo sections
- `lab.css`: responsive layout and component states, extending the portfolio theme
- `lab.js`: independent logic and browser event handling
- `logic.test.cjs`: Node-based checks for pure functions (no dependency install)

## Verify

Run `node demos/logic.test.cjs` from the repository root with Node.js installed. The eight underlying logic checks were exercised when creating the demo; the browser UI and deployed page require separate smoke testing.

Check input validation, generation and file export, filter and reset behavior, malformed JSON handling, mobile menu-free layout, theme switching, keyboard access and reduced motion. Test on actual browsers before claiming compatibility.

## Privacy

All data is synthetic or entered by the current visitor; inputs stay in memory, except the shared portfolio theme preference in local storage. The code makes no external API calls and does not persist order or task records. The generated iframe is sandboxed without script or same-origin permissions. Do not enter personal data or credentials. Exported pages are editable examples, not production-reviewed websites.
