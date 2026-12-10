**Deutsch** | [English](./DEVELOPMENT.md)

# Entwicklerdokumentation

Diese Anleitung richtet sich an Mitwirkende, die das PSOURCE Toolkit lokal entwickeln, testen oder bauen. Das [Benutzerhandbuch](./HANDBUCH.md) erklärt die Bedienung; der [Produktüberblick](../README.md) beschreibt Funktionen und Installation.

## Lokal starten

Klone das Repository in das Plugin-Verzeichnis Deiner lokalen Installation:

```bash
git clone https://github.com/Power-Source/psource-branding.git
cd psource-branding
npm ci
npm test
```

Für die JavaScript-Regressionstests wird **Node.js 18+** benötigt. Verwende für die Entwicklung vorzugsweise eine aktuelle LTS-Version, die auch die Anforderungen der installierten Build-Abhängigkeiten erfüllt.

## Tests

```bash
npm test
```

Die Tests verwenden den integrierten Node.js-Test-Runner sowie jsdom und jQuery für DOM-Tests. Abgedeckt werden unter anderem:

- ACE-Tokenizer und problematische Regex-Eingaben
- Sichere Darstellung von Select-Labels und Icon-Namen
- Hinzufügen, Aktualisieren und Entfernen von Multistrings-Tags
- HTTP(S)- und Fragment-Weiterleitungen
- Bereinigte HTML-Benachrichtigungen
- Textausgabe von Admin-Bar-Untermenütiteln

Die Tests ersetzen keinen vollständigen Funktionstest innerhalb von ClassicPress oder WordPress.

## Shared UI synchronisieren

```bash
npm run sync:shared-ui
```

Das Skript bezieht Shared UI standardmäßig aus [`Power-Source/ps-shared-ui`](https://github.com/Power-Source/ps-shared-ui), Branch `main`. Ist die Git-Quelle nicht erreichbar, versucht es einen lokalen Fallback.

| Umgebungsvariable | Zweck | Standard |
| --- | --- | --- |
| `PS_SHARED_UI_GIT_URL` | Git-Quelle | `https://github.com/Power-Source/ps-shared-ui.git` |
| `PS_SHARED_UI_REF` | Branch oder Tag für den Clone | `main` |
| `PS_SHARED_UI_LOCAL_PATH` | Lokale Quelle bei fehlgeschlagenem Clone | `../ps-shared-ui` |

> **Wichtig:** Die Synchronisierung überschreibt unter anderem [`assets/js/shared-ui.js`](../assets/js/shared-ui.js). Lokale Sicherheitskorrekturen müssen auch in der Shared-UI-Quelle vorhanden sein. Prüfe anschließend den Diff, führe die Tests aus und aktualisiere das minifizierte Bundle.

## Build und JavaScript-Bundles

```bash
npm run build
```

Dieser Befehl **synchronisiert zuerst Shared UI** und startet anschließend Gulp. Der vorhandene [`gulpfile.js`](../gulpfile.js) erzeugt Ausgaben unter `dist/`; er ersetzt nicht automatisch die separat eingebundenen minifizierten Dateien unter `assets/js/`.

Für die Styles erwartet Gulp `assets/scss/**/*.scss` und das Node-Paket `sass`. Letzteres ist derzeit nicht direkt im Projekt deklariert. Ein erfolgreicher Regressionstest bedeutet daher nicht automatisch, dass der Build durchläuft.

Wenn Du gezielt das eingebundene Shared-UI-Bundle nach einer Änderung aktualisieren möchtest:

```bash
node <<'NODE'
const fs = require('node:fs');
const uglify = require('uglify-js');
const source = fs.readFileSync('assets/js/shared-ui.js', 'utf8');
const result = uglify.minify(source);
if (result.error) throw result.error;
fs.writeFileSync('assets/js/shared-ui.min.js', result.code + '\n');
NODE

npm test
```

`uglify-js` wird über die vorhandene `gulp-uglify`-Abhängigkeit installiert.

## DOMPurify aktualisieren

HTML-Benachrichtigungen werden mit **DOMPurify** bereinigt. Die Bibliothek wird lokal und vor Shared UI geladen; dafür ist kein CDN-Aufruf erforderlich.

Bei einem Bibliotheksupdate:

1. Die `dompurify`-Abhängigkeit und den Lockfile aktualisieren.
2. Folgende Dateien aus dem installierten Paket nach [`external/dompurify/`](../external/dompurify/) übernehmen:
   - `dist/purify.min.js`
   - `dist/purify.min.js.map`
   - `LICENSE`
3. `npm test` ausführen und die Darstellung der Hinweise in der Administration prüfen.

## Projektstruktur

```text
psource-branding/
├── assets/              # Styles, Skripte, Bilder und Schriften
├── etc/                 # Konfiguration und Modulregistrierung
├── external/            # Lokal eingebundene Bibliotheken
├── inc/                 # Plugin-Klassen und Module
├── languages/           # Übersetzungsdateien
├── scripts/             # Hilfsskripte, unter anderem Shared-UI-Sync
├── tests/               # JavaScript- und DOM-Regressionstests
├── views/               # Templates für Administration und Frontend
├── psource-branding.php # Plugin-Einstiegspunkt und Versionsangabe
└── readme.txt           # Plugin-Metadaten und vollständiger Changelog
```

## Code-Beiträge

Halte Änderungen fokussiert, ergänze passende Tests und aktualisiere betroffene Dokumentation sowie ausgelieferte Bundles.
