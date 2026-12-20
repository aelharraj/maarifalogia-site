# maarifalogia.com

The website of the YouTube channel **Maarifalogia | مَعْرِفَة لُوجِيَا** (Moroccan history told in Moroccan Darija).
Plain static HTML and CSS, no build step, served by GitHub Pages at https://maarifalogia.com.

The channel's rules, tasks and decisions live in the private repo `aelharraj/maarifalogia`. Read its `RULES.md` before writing a page. This repo holds only what the public sees.

## Layout
| Path | What it is |
|---|---|
| `index.html` | Home page: video cards, "who we are" |
| `videos/<slug>/index.html` | One page per long video |
| `assets/style.css` | All styles (brand colors from the channel's brand kit) |
| `CNAME` | `maarifalogia.com` (GitHub Pages custom domain) |
| `sitemap.xml`, `robots.txt` | For Google. Add every new page to `sitemap.xml`. |
| `404.html` | Page for broken links |

## Adding a page for a new video
1. Copy `videos/ibn-battuta/` to `videos/<new-slug>/` (Latin letters, hyphens).
2. Keep the same 5 parts, in this order: **5-line summary → video → key dates table → where sources disagree → sources**. Add the Shorts list if there are Shorts.
3. Update `<title>`, `description`, `canonical`, `og:*` and the `VideoObject` JSON-LD (YouTube id, upload date, duration).
4. Add a card on `index.html` and a line in `sitemap.xml`.
5. Put the page link in the video's YouTube description as «المراجع كاملين: https://maarifalogia.com/videos/<slug>/».

## Rules for the text (from the channel's RULES.md)
- Moroccan Darija in Arabic script, the simplest and most common words.
- Every historical fact comes from a source listed on the page. Say clearly where historians disagree.
- Titles use the name people search for (e.g. «معركة وادي المخازن 1578»).
- Videos are embedded from YouTube (`youtube-nocookie.com`), never hosted here.
- No secrets, emails, account names, IDs, verification codes, private links or big media files in this repo: it is public and every file is served on the site. Notes and status go to the private ops repo, never here.
- Visitor stats: Cloudflare Web Analytics (cookieless, no consent banner; added 2026-12-20, Abdel asked for a visitor dashboard). Every page ends with the beacon `<script>` (copy it from `index.html`) and its CSP allows `script-src https://static.cloudflareinsights.com` and `connect-src https://cloudflareinsights.com`. That is the only script on the site.

## Preview locally
```
python -m http.server 8000
```
then open http://localhost:8000.
