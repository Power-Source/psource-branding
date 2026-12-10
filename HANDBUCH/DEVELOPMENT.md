[Deutsch](./ENTWICKLUNG.md) | **English**

# Development guide

This guide is for contributors who develop, test, or build PSOURCE Toolkit locally. The [user manual](./HANDBUCH.md) covers plugin usage; the [product overview](../README.en.md) describes its features and installation.

## Getting started locally

Clone the repository into the plugins directory of your local installation:

```bash
git clone https://github.com/Power-Source/psource-branding.git
cd psource-branding
npm ci
npm test
```

The JavaScript regression tests require **Node.js 18+**. For development, prefer a current LTS release that also meets the requirements of the installed build dependencies.

## Tests

```bash
npm test
```

The tests use the built-in Node.js test runner, plus jsdom and jQuery for DOM testing. Coverage includes:

- The ACE tokenizer and problematic regular expression inputs
- Safe rendering of select labels and icon names
- Adding, updating, and removing multistrings tags
- HTTP(S) and fragment navigation
- Sanitized HTML notices
- Text rendering of admin bar submenu titles

These tests do not replace full functional testing within ClassicPress or WordPress.

## Synchronizing Shared UI

```bash
npm run sync:shared-ui
```

By default, the script fetches Shared UI from the `main` branch of [`Power-Source/ps-shared-ui`](https://github.com/Power-Source/ps-shared-ui). If the Git source is unavailable, it tries a local fallback.

| Environment variable | Purpose | Default |
| --- | --- | --- |
| `PS_SHARED_UI_GIT_URL` | Git source | `https://github.com/Power-Source/ps-shared-ui.git` |
| `PS_SHARED_UI_REF` | Branch or tag to clone | `main` |
| `PS_SHARED_UI_LOCAL_PATH` | Local source if cloning fails | `../ps-shared-ui` |

> **Important:** Synchronization overwrites files including [`assets/js/shared-ui.js`](../assets/js/shared-ui.js). Local security fixes must also be present in the Shared UI source. Review the diff afterward, run the tests, and update the minified bundle.

## Build and JavaScript bundles

```bash
npm run build
```

This command **synchronizes Shared UI first**, then runs Gulp. The existing [`gulpfile.js`](../gulpfile.js) writes output to `dist/`; it does not automatically replace the separately loaded minified files under `assets/js/`.

For styles, Gulp expects `assets/scss/**/*.scss` and the `sass` Node package. The latter is currently not declared directly in the project. A successful regression test run therefore does not imply that the build will succeed.

To specifically update the loaded Shared UI bundle after a change:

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

`uglify-js` is installed through the existing `gulp-uglify` dependency.

## Updating DOMPurify

HTML notices are sanitized with **DOMPurify**. The library is loaded locally before Shared UI; no CDN request is required.

When updating the library:

1. Update the `dompurify` dependency and the lockfile.
2. Copy the following files from the installed package into [`external/dompurify/`](../external/dompurify/):
   - `dist/purify.min.js`
   - `dist/purify.min.js.map`
   - `LICENSE`
3. Run `npm test` and check how notices render in the administration interface.

## Project structure

```text
psource-branding/
├── assets/              # Styles, scripts, images, and fonts
├── etc/                 # Configuration and module registration
├── external/            # Locally bundled libraries
├── inc/                 # Plugin classes and modules
├── languages/           # Translation files
├── scripts/             # Helper scripts, including Shared UI sync
├── tests/               # JavaScript and DOM regression tests
├── views/               # Administration and frontend templates
├── psource-branding.php # Plugin entry point and version declaration
└── readme.txt           # Plugin metadata and full changelog
```

## Contributing code

Keep changes focused, add appropriate tests, and update the affected documentation and distributed bundles.
