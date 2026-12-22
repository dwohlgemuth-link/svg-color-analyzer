![SVG Farb-Analysator](docs/images/banner.png)

# SVG Farb-Analysator

[![Neueste Version](https://img.shields.io/github/v/release/dwohlgemuth-link/svg-color-analyzer?label=release)](https://github.com/dwohlgemuth-link/svg-color-analyzer/releases/latest)
![Plattform](https://img.shields.io/badge/platform-web%20browser-0078d4)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-f7df1e)
![Offline](https://img.shields.io/badge/offline-ready-2ea043)
![No uploads](https://img.shields.io/badge/uploads-none-lightgrey)

**[Live-App öffnen](https://dwohlgemuth-link.github.io/svg-color-analyzer/)** (ohne Installation)

Sieh, welche Farben eine SVG-Grafik wirklich enthält und in welchem Verhältnis, Pixel für Pixel. Die Datei wird in deinem Browser analysiert und nie hochgeladen. Kein Konto, keine Cookies, keine Analyse-Dienste.

**[English version](README.md)**

## Vorschau

Bildschirmfoto mit erfundenen Beispieldaten.

![Ergebnisansicht: Vorschau der Grafik, Toleranzregler und Farbtabelle mit Pixelzahl und Anteil](docs/images/preview.de.png)

## Funktionen

| Funktion | Details |
| --- | --- |
| Eingabe | `.svg`-Datei ablegen oder per Klick wählen |
| Pixelanalyse | Zeichnet die Grafik auf ein Canvas und zählt jedes Pixel |
| Ergebnis | Farbfeld, HEX-Code, Pixelzahl und Anteil je Farbgruppe |
| Exakte Summen | Anteile mit zwei Nachkommastellen, zusammen immer 100,00 % (Hare-Niemeyer) |
| Toleranz | 0 bis 50 %: fasst ähnliche Töne, etwa aus der Kantenglättung, nach RGB-Abstand zusammen |
| Transparenz | Transparente Pixel ignorieren oder mitzählen |
| Mobil | Info-Fenster und ein Hinweis zum iOS-Home-Bildschirm |
| Sprachen | Deutsch und Englisch, jederzeit umschaltbar |

## Schnellstart

1. Live-App öffnen.
2. Eine SVG-Datei auf die Fläche ziehen.
3. Toleranz einstellen, bis die Farbgruppen zum Bild passen.

**Auf dem Home-Bildschirm:** Die App erkennt Gerät und Browser und zeigt die passenden Schritte, beim ersten Aufruf und im Info-Fenster.

## Offline

Beim ersten Besuch legt ein Service Worker die App, ihre Styles und die Schrift in deinem Browser ab. Danach öffnet sie auch ohne Verbindung. Bist du online, kommen Änderungen an der App von selbst an.

## So funktioniert es

Die Grafik wird in ihrer eigenen Größe gezeichnet, auf höchstens 2000 Pixel an der längeren Seite
verkleinert (800 × 800, wenn sie keine Größe angibt). Pixel mit einem Alphawert unter 10 gelten als
transparent. Gruppiert wird von der häufigsten Farbe abwärts.

## Bekannte Grenzen

- Kantenglättung erzeugt zusätzliche Töne; die Toleranz fasst sie zusammen.
- Bilder und Schriften, die die SVG von anderswo lädt, werden nicht dargestellt.
- Große Grafiken werden in der verkleinerten Fassung ausgewertet.
- Der erste Besuch braucht eine Internetverbindung, danach läuft die App offline.

## Lokal ausführen

Es gibt keinen Build-Schritt. Die App ist die `index.html`; als Datei geöffnet läuft sie ohne Offline-Funktion.

```powershell
git clone https://github.com/dwohlgemuth-link/svg-color-analyzer.git
start svg-color-analyzer/index.html
```

Gebaut mit: HTML · JavaScript · Canvas · Tailwind CSS.

## Datenschutz und Lizenz

© 2026 Damon C. Wohlgemuth-Link ([@dwohlgemuth-link](https://github.com/dwohlgemuth-link))

Die gewählte SVG-Datei wird in deinem Browser gelesen und analysiert. Sie wird nirgendwohin übertragen. Die Seite selbst lädt Tailwind CSS und die Schrift Inter von externen Servern, siehe [PRIVACY.md](PRIVACY.md). Veröffentlicht unter der [MIT-Lizenz](LICENSE); Komponenten Dritter stehen in [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).
