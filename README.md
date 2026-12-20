# Dumb Factory website

Edit `src/index.template.html` and the dictionaries in `src/locales`.
Use Node.js 22 to build and test without installing dependencies.

```sh
node build.cjs && node test.cjs
```

Open `dist/index.html` for a standalone preview. English content renders without JavaScript.
To add a language, copy the English dictionary, translate its values, and add its script tag alongside the existing languages in the template.

Pull requests targeting main run the verify job. Only successful builds on main can deploy to GitHub Pages through GitHub Actions.
