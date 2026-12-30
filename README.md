# Settlement Navigator

A multilingual, browser-based prototype that helps newcomers explore settlement tasks in Norway. Built from the internship team's Settlement Navigator and healthcare prototypes.

## Features

- English, Persian, Arabic, Spanish, Turkish and Swahili interface
- Profile selection and a suggested order of tasks
- Municipality selection for Oslo, Trondheim and Bergen
- Task guides for residence registration, identification, healthcare, banking, electronic ID and local services
- Progress tracking during the current page session
- Searchable glossary and links to relevant information sources
- Responsive layout, keyboard controls and right-to-left support for Persian and Arabic

## Run locally

Install Node.js 18 or newer, then run these commands from the project folder.

```bash
npm start
```

Open http://localhost:3000. No API keys or external packages are required. Set the `PORT` environment variable to use another port.

## Tests

```bash
npm test
```

The tests cover language data, suggested task ordering, progress, navigation logic and the local server.

## Publish with GitHub Pages

1. Create a GitHub repository and upload the contents of this folder, including `.gitignore`.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, then select your branch and the root folder.
4. Save and open the URL provided by GitHub when deployment completes.

The site is static. GitHub Pages does not need the local Node server.

## Project structure

- `index.html` — application entry point
- `styles.css` — responsive styling
- `script.js` — navigation, task logic and interface
- `translations.js` — multilingual text and glossary
- `server.js` — local development server
- `tests/` — automated tests

## Scope and privacy

This is an educational prototype. Suggested task ordering is illustrative and does not determine legal eligibility or mandatory steps. Guidance depends on citizenship and individual circumstances. Check current information with the relevant authorities.

The app does not submit registrations, collect credentials, connect to government systems or use an AI model. Progress is held in memory and resets when the page is refreshed. Links open external websites where users can take official actions. Translations should be reviewed by native speakers before production use.

## Information sources

- [UDI](https://www.udi.no/en/) — immigration and residence
- [Skatteetaten](https://www.skatteetaten.no/en/person/national-registry/moving/to-norway/) — moving and registration
- [Helsenorge](https://www.helsenorge.no/en/change-doctor-gp/about/) — general practitioner information
- [Finans Norge](https://www.finansnorge.no/en/tema/new-in-norway/opening-a-bank-account-in-norway/) — opening a bank account
- [Norge.no](https://www.norge.no/en/logging-public-services/46) — electronic ID
- Municipal websites for Oslo, Trondheim and Bergen

## Attribution

This repository combines work from the internship program. Add the names and contributions of team members as appropriate, and confirm the team's permission before making the repository public. No license is asserted for the original team work.
