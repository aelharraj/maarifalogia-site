# maarifalogia.com

The website of the YouTube channel **Maarifalogia | مَعْرِفَة لُوجِيَا** (Moroccan history told in Moroccan Darija).
Plain static HTML and CSS (generated, see below), served by GitHub Pages at https://maarifalogia.com.

The channel's rules, tasks and decisions live in the private repo `aelharraj/maarifalogia`. Read its `RULES.md` before writing a page. This repo holds only what the public sees.

## Languages
- Arabic script Darija at the root (`/`, `/videos/<slug>/`), the channel's own language.
- French `/fr/`, English `/en/`, Spanish `/es/`: the same pages, translated for readers around the world.
- Every page has `lang`/`dir`, `hreflang` alternates (x-default = Arabic), a language switcher, and an entry with its alternates in `sitemap.xml`.

## Layout
| Path | What it is |
|---|---|
| `index.html`, `fr/`, `en/`, `es/` | Home page per language: latest video, timeline index, video cards, Shorts, about |
| `videos/<slug>/index.html` (+ `/<lang>/videos/<slug>/`) | One page per long video: 5-line summary, video, chapters, key dates, where sources disagree, Shorts, sources, more stories |
| `assets/style.css` | All styles (brand colors from the channel's brand kit). Bump `?v=N` (CSS_VERSION in build.py) on every change |
| `CNAME` | `maarifalogia.com` (GitHub Pages custom domain) |
| `sitemap.xml`, `robots.txt` | For search engines |
| `404.html` | Page for broken links (all 4 languages) |

## The pages are generated
Do not edit the HTML by hand. Text and video data live in `site-src/` in the private ops repo (`ui.py` = interface text, `videos.py` = every story in 4 languages, `build.py`, `style.css`).
Change those, then run `python3 build.py <this clone> --lastmod=YYYY-MM-DD`, check the diff, run the security scan, and open a PR.

## Adding a page for a new video
1. Add the video to `videos.py` (YouTube id, date, duration, era, chapters, summary, key dates, disagreements, public Shorts, sources) in all 4 languages. Facts only from the video's checked fact file and its YouTube description.
2. Build, check, open a PR; Abdel's yes before merging (merging = live at once).
3. Put the page link in the video's YouTube description as «المراجع كاملين: https://maarifalogia.com/videos/<slug>/» (needs Abdel's yes).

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
