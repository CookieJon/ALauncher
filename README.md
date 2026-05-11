# ALauncher

A simple Capacitor web app scaffold for an Android tablet home launcher. It uses vanilla HTML/CSS/JS and local Ionic assets to allow offline operation.

## Setup

1. Open a terminal in `c:\_JON\ALauncher`
2. Run `npm install`
3. Run `npm run start` to preview the app locally at `http://localhost:8100`

## Android

After install, add Android support with:

```bash
npm run add:android
```

Then sync and open the project with:

```bash
npm run sync
npm run open:android
```

## Notes

- Web assets are in `src/`
- `capacitor.config.json` points Capacitor to the web assets
- No remote CDN resources are used in `src/index.html`
- Local Ionic vendor files are copied into `src/vendor/ionic` by the `prepare-vendor` script
