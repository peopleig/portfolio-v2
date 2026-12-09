# Prachet Patel's portfolio

Run `npm install`, then `npm run dev` to open the local preview. `npm run build` produces the static site in `dist/`.

The intro and homepage layout are in `src/pages/index.astro`. Projects, sample photo captions, and the reading list are in `src/content/portfolio.ts`. Add or edit the Markdown files in `src/pages/writing/` to update the writing section.

The preview uses sample writing, a sample reading list, and photographs from the [previous portfolio](https://peopleig.github.io/Portfolio/#photos). The [questionnaire](PORTFOLIO-QUESTIONNAIRE.md) is for replacing that content.

The default build targets `peopleig.github.io/`. For a GitHub Pages project URL under `/portfolio-v2/`, build with `PORTFOLIO_BASE=/portfolio-v2 npm run build`.
