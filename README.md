# fahad0001.github.io

Personal site of Hafiz Fahad Siddique (Fahad Mir): senior full-stack and AI engineer in the Netherlands.

Live: https://fahad0001.github.io/

## How it is built

Plain HTML, CSS and a little JavaScript. There is no build step and no framework, so GitHub Pages serves the files as they are.

| Path | What it is |
| --- | --- |
| `index.html` | The whole page: hero with the layer stack, about, selected work (open one by one), career chart, stack, contact |
| `404.html` | Page for old or wrong links |
| `assets/styles.css` | All styles, light and dark theme |
| `assets/main.js` | Load animation, stack hover, work rows, pipeline animation, theme toggle, mobile menu, removes the old service worker |
| `assets/fonts/` | IBM Plex Sans, Sans Condensed and Mono (SIL Open Font License), self-hosted |
| `assets/og-image.png` | Preview image for LinkedIn and other link previews |
| `resume.pdf` | CV download (no home address) |
| `sw.js` | Removes the service worker the old 2020 site installed. Keep it for a few months. |

## Edit content

All text is in `index.html`. Open it in a browser to preview. Because the page uses root paths (`/assets/...`), preview it through a small local server:

```
python -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

Commit and push to `master`. GitHub Pages publishes the root of the branch.

## Use the custom domain fahadmir.com

Important for email: the domain's MX record points to `fahadmir.com` itself, so mail for hi@fahadmir.com goes to the current web host. If you point `fahadmir.com` to GitHub Pages without changing that, email stops working. First ask your hosting provider for the mail server's own host name (often `mail.fahadmir.com`), set the MX record to it, and check that mail still arrives. Then do the steps below.

1. Optional but recommended: verify `fahadmir.com` for GitHub Pages in your GitHub account settings first, to protect against domain takeover.
2. In the repository on GitHub: Settings > Pages > Custom domain, enter `fahadmir.com` and save. GitHub adds a `CNAME` file.
3. At the domain provider, point the domain to GitHub Pages: `A` records for `fahadmir.com` to 185.199.108.153, 185.199.109.153, 185.199.110.153 and 185.199.111.153, and a `CNAME` record for `www` to `fahad0001.github.io`.
4. Turn on "Enforce HTTPS" when GitHub offers it.
5. Replace `https://fahad0001.github.io/` with `https://fahadmir.com/` in `index.html` (canonical, og:url, og:image, JSON-LD), `robots.txt` and `sitemap.xml`.
