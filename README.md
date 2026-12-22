![SVG Color Analyzer](docs/images/banner.png)

# SVG Color Analyzer

[![Latest release](https://img.shields.io/github/v/release/dwohlgemuth-link/svg-color-analyzer?label=release)](https://github.com/dwohlgemuth-link/svg-color-analyzer/releases/latest)
![Platform](https://img.shields.io/badge/platform-web%20browser-0078d4)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-f7df1e)
![Offline](https://img.shields.io/badge/offline-ready-2ea043)
![No uploads](https://img.shields.io/badge/uploads-none-lightgrey)

**[Open the live app](https://dwohlgemuth-link.github.io/svg-color-analyzer/)** (nothing to install)

See which colors an SVG graphic really contains, and in what proportions, pixel by pixel. The file is analyzed in your browser and never uploaded. No account, no cookies, no analytics.

**[Deutsche Version](README.de.md)**

## Preview

Screenshot with invented sample data.

![Result view: preview of the graphic, tolerance slider and a table of colors with pixel count and share](docs/images/preview.png)

## Features

| Feature | Details |
| --- | --- |
| Input | Drop an `.svg` file or click to choose one |
| Pixel analysis | Renders the graphic to a canvas and counts every pixel |
| Results | Color swatch, HEX code, pixel count and share for each color group |
| Exact totals | Shares have two decimals and always add up to 100.00 % (Hare-Niemeyer) |
| Tolerance | 0 to 50 %: groups similar shades, for example from anti-aliasing, by distance in RGB |
| Transparency | Transparent pixels can be ignored or counted |
| Mobile | Info dialog and a hint for adding the app to the iOS home screen |
| Languages | German and English, switchable at any time |

## Quick start

1. Open the live app.
2. Drop an SVG file onto the upload area.
3. Adjust the tolerance until the color groups match what you see.

**On the home screen:** The app detects your device and browser and shows the matching steps, on first visit and in the info dialog.

## Offline

On the first visit a service worker stores the app, its styles and the font in your browser. From then on it also opens without a connection. When you are online, updates to the app arrive by themselves.

## How it works

The graphic is drawn at its own size, scaled down to at most 2000 pixels on the longer side (800 × 800
if it declares no size). Pixels with an alpha value below 10 count as transparent. Colors are then grouped
from the most frequent one downwards.

## Known limits

- Anti-aliasing creates extra shades; use the tolerance to merge them.
- Images and fonts that the SVG loads from other places are not rendered.
- Large graphics are analyzed in the reduced size.
- The first visit needs an internet connection; after that the app works offline.

## Run locally

There is no build step. The app is `index.html`; opened as a file it runs without the offline function.

```powershell
git clone https://github.com/dwohlgemuth-link/svg-color-analyzer.git
start svg-color-analyzer/index.html
```

Built with: HTML · JavaScript · Canvas · Tailwind CSS.

## Privacy and license

© 2026 Damon C. Wohlgemuth-Link ([@dwohlgemuth-link](https://github.com/dwohlgemuth-link))

The SVG file you choose is read and analyzed inside your browser. It is not uploaded anywhere. The page itself loads Tailwind CSS and the Inter font from external servers, see [PRIVACY.md](PRIVACY.md). Released under the [MIT License](LICENSE); third-party components are listed in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
