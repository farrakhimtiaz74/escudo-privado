# Escudo Privado

A mobile-first, 100% client-side privacy and anti-scam toolkit, available in
Spanish (default), Urdu (RTL) and English.

Nothing you process leaves your device: images, links, messages, passphrases
and passwords are handled in the browser with the Canvas, URL, FileReader and
Web Crypto APIs. There is no backend, no account and no tracker.

## Tools

| Tab | What it does |
| --- | --- |
| **Marca DNI** | Watermarks an ID photo with repeated diagonal text and an optional tracking tag (recipient, date, unique code). Optional grayscale. |
| **Enlaces** | Analyzes a pasted SMS or WhatsApp message: suspicious links (raw IPs, HTTP, shorteners, suspicious TLDs, brand impersonation and typosquatting), scam phrases, and a Low / Medium / High risk level. Creates a shareable warning card. |
| **Metadatos** | Reads the EXIF data of a JPEG (device, date, GPS with a map link) with a pure-JavaScript parser, and removes it by redrawing the photo on a canvas. |
| **Secretos** | Encrypts and decrypts a note with a passphrase: PBKDF2 (250,000 iterations, SHA-256) and AES-GCM. Output as text or emojis. |
| **Contraseña** | Estimates how long a password would take to crack, flags common passwords, and generates strong passwords with `crypto.getRandomValues`. |
| **Difuminar** | Pixelates or blacks out regions of a photo (faces, phone numbers, IBANs) and exports the redacted image. |
| **Mi score** | An 8-question privacy-habits quiz with a 0–100 score, a rank and tips, plus a shareable card. |

## Project layout

```
index.html        Markup for all tools and the language switcher
styles.css        Theme variables (light and dark), layout, RTL rules
app.js            Translations, all tools, and the optional usage counter
sw.js             Service worker: offline cache and update prompt
manifest.json     PWA manifest (installable on phones)
icon.svg          App icon
.github/workflows/deploy-pages.yml   Deploys the site to GitHub Pages
tests/            End-to-end tests and their fixtures (see below)
```

There is no build step and no framework. Everything runs directly from these
files.

## Run locally

Any static file server works. Service workers need `https` or `localhost`:

```sh
python3 -m http.server 8080
# then open http://localhost:8080
```

## Deploy

Pushes to `main` run `.github/workflows/deploy-pages.yml`, which publishes the
repository root to GitHub Pages. In the repository settings, set
**Pages → Source** to **GitHub Actions** (this is required once).

## Languages

The language switcher (`ES` | `اردو` | `EN`) is in the header. The choice is
saved in `localStorage`. Choosing `اردو` sets `dir="rtl"` and `lang="ur"` on the
page and switches to a Nastaliq-friendly font. All strings are in one
dictionary at the top of `app.js`.

## Anonymous usage counter

`app.js` has a Supabase block at the bottom that logs only anonymous events:
`{ tool_used, language, created_at }`. It is **on** and points at the project
`escudo-privado-counter`. The privacy badge in the app tells users this.

The table has row level security on. The public anon key can insert rows but
cannot read, update or delete them. To turn the counter off, clear
`SUPABASE_URL` and `SUPABASE_ANON_KEY` in `app.js`; the app then makes no
network requests. The table setup SQL is in the comment above the block. Use
only the public anon key, never the service-role key.

## Tests

### EXIF reader and metadata stripper

`tests/exif-test.js` is an end-to-end test for the **Metadatos** tool. It
uploads each file in `tests/exif-fixtures/` through the real file input, checks
the rendered result, and then strips a GPS photo, downloads the copy and checks
that it no longer contains EXIF data.

The fixtures cover:

- little-endian and big-endian EXIF
- GPS in the northern/western, southern/western and southern/eastern hemispheres
- a photo with no GPS, a JPEG with no EXIF, and a PNG
- a corrupted IFD pointer and a file truncated inside its EXIF block

The test needs [Playwright](https://playwright.dev) and a Chromium browser.

```sh
npm install playwright            # or use an existing Playwright install
# In a second terminal, serve the repository:
python3 -m http.server 8080
# Then run the test:
BASE_URL=http://localhost:8080 node tests/exif-test.js
```

If Chromium is not in Playwright's default location, point to it with
`CHROME_PATH=/path/to/chromium`. The script exits with status `0` when all
checks pass and `1` otherwise.

To regenerate the little-endian fixture from a big-endian one:

```sh
python3 tests/exif-fixtures/to_le.py input_big_endian.jpg output_little_endian.jpg
```

## Privacy notes

- The app sends no images, links, messages, passwords or keys anywhere.
- Images are redrawn on a canvas when you download them, which removes EXIF
  and GPS data.
- The password meter is an estimate for an offline GPU attack at 100 billion
  guesses per second. It is not a guarantee of security.
- The link inspector uses heuristics. A "Low" result does not prove a link is
  safe.
