# Dumb Factory website

Edit `src/index.template.html` and the dictionaries in `src/locales`.
Use Node.js 22 to build and test without installing dependencies.

```sh
node build.cjs && node test.cjs
```

Open `dist/index.html` for a local preview. The tab icon is in the same folder. English content renders without JavaScript.
To add a language, copy the English dictionary, translate its values, and add its script tag alongside the existing languages in the template.

`src/roadmap.md` contains the first few rows of the public roadmap from the linked Dumb Factory revision. Refresh the excerpt and its source commit together when the roadmap changes. Localize the descriptions by release target in `roadmapSummaries`. The build reads the English descriptions from the excerpt and works offline.

Pull requests targeting main run the verify job. Only successful builds on main can deploy to GitHub Pages through GitHub Actions.
