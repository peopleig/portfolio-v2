# Portfolio-V2
Because the first one was kinda shit.  

### Setup
Follow the below instructions
``` bash
npm install
npm run dev # To open the local preview
npm run build # Produces static site in dist/
npm run preview # Serves the built site over HTTP
```

### Details

The intro and homepage layout are in `src/pages/index.astro`.  
Projects and the reading list are in `src/content/portfolio.ts`. Photo metadata is in `src/content/photography.ts`.  
Add or edit the Markdown files in `src/pages/writing/` to update the writing section.  

The default build uses `/` as its base path. To build for `https://peopleig.github.io/portfolio-v2/`, run `PORTFOLIO_BASE=/portfolio-v2 npm run build`. Use `PORTFOLIO_BASE=/portfolio-v2 npm run preview` to preview that build locally.
