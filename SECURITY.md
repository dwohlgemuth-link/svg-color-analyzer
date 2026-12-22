# Security Policy

## Supported versions

Fixes are provided for the current live version only.

## Report a vulnerability

Please do not publish details in an issue or discussion. Use **Report a vulnerability** on the repository's
[Security tab](https://github.com/dwohlgemuth-link/svg-color-analyzer/security) (GitHub private vulnerability reporting). If that button is not shown, open an
issue that only asks for a private contact, without any details.

In the private report, include the browser, the steps to reproduce and the impact you see.

This is a spare-time project, so there is no guaranteed response time.

## Architecture

The app is a static page without a server component. It is served over HTTPS by GitHub Pages and loads
Tailwind CSS from `cdn.tailwindcss.com` and the Inter font from Google Fonts. Your input is processed in the
browser. A service worker (`sw.js`) keeps a copy of the app, the script and the font for offline use; the
external files are refreshed in the background. Data handling is described in [PRIVACY.md](PRIVACY.md).
