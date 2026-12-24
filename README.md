# StarWars Wiki Card

A quick little React SPA using React Query to display paginated data retrieved from [SWAPI](https://swapi.dev).
Live at https://nm-sw-wiki-cards.netlify.app

## Run it

Needs Node 22.22 or newer (24 LTS: 24.15 or newer).

```
npm ci
npm start          # development server
npm test           # tests, with a faked SWAPI
npm run build      # the site, in build/
npm run preview    # serves build/ to check it
```

## Publish it

The Netlify site is not linked to this repo: run `npm run build` and drop the `build` folder on the site's Deploys page.
