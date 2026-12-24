# maarifalogia.com

The website of the YouTube channel **Maarifalogia | مَعْرِفَة لُوجِيَا** (Moroccan history told in Moroccan Darija).
Plain static HTML and CSS (generated, see below), served by GitHub Pages at https://maarifalogia.com.

The channel's rules, tasks and decisions live in the private repo `aelharraj/maarifalogia`. Read its `RULES.md` before writing a page. This repo holds only what the public sees.

## Languages
- Arabic script Darija at the root (`/`, `/videos/<slug>/`), the channel's own language. It lists every video and Short.
- Shorts are shown only in the languages they exist in: all of them on Arabic pages, only those with an English or French audio track on `/en/` and `/fr/`, none on `/es/` yet. The player opens in the page's language (`hl=`).
- French `/fr/`, English `/en/`, Spanish `/es/`: the same pages, translated for readers around the world.
- Every page has `lang`/`dir`, `hreflang` alternates (x-default = Arabic), a language switcher, and an entry with its alternates in `sitemap.xml`.

## Layout
| Path | What it is |
|---|---|
| `index.html`, `fr/`, `en/`, `es/` | Home page per language: latest video, timeline index, video cards, Shorts, about |
| `videos/<slug>/index.html` (+ `/<lang>/videos/<slug>/`) | One page per long video: topic links, video, chapters, 5-line summary, the full story text section by section (each part jumps the player to that minute), key dates, where sources disagree, Shorts, sources, more stories |
| `topics/` and `topics/<slug>/` (+ `/<lang>/topics/...`) | Topic pages: eras, people, places and themes. Each has a short intro, key dates, links to the story parts, where the sources disagree and glossary words, all pulled from the story pages, then its stories and Shorts |
| `assets/style.css` | All styles (dark navy and gold, from the channel's brand kit). Bump `?v=N` (ASSET_VERSION in build.py) on every change |
| `assets/site.js` | Plays YouTube inside the site (in place, or in a centred pop-up for cards and Shorts; chapters jump the main player; `?t=N` in a story address starts it at N seconds). Without it, links open YouTube |
| `assets/lang.js` | Arabic home page only: on a visitor's first visit, opens /fr/, /en/ or /es/ from the time zone of their device (Arab countries Arabic; France, French-speaking and African countries French; Spanish-speaking countries Spanish; elsewhere English). Never for robots, never after the visitor picks a language |
| `map/`, `glossary/`, `how-we-check/`, `search/` (+ `/<lang>/...`) | Map of the places in the stories, glossary of historical words, how we check the facts, and site search (the search page is `noindex`) |
| `assets/search.js` | Search page only: searches an index that is inside the page itself (nothing is fetched), builds results with textContent |
| `assets/map-region.svg`, `assets/map-wide.svg` | Map outlines from Natural Earth (public domain, via the world-atlas package, ISC). Pins are drawn on top by the page |
| `assets/fonts/` | Self-hosted fonts (Reem Kufi, Noto Naskh Arabic, Fraunces, Inter; SIL Open Font License, see FONTS-LICENSE.txt) |
| `CNAME` | `maarifalogia.com` (GitHub Pages custom domain) |
| `sitemap.xml`, `robots.txt` | For search engines. `lastmod` changes only for pages whose text, links or structured data changed; story pages also list their video |
| `favicon.ico`, `assets/icon-192.png`, `assets/apple-touch-icon.png`, `assets/logo-512.png` | The channel's logo (browser tab, search results, structured data) |
| `.github/workflows/indexnow.yml` | After each deploy, sends the changed pages to IndexNow (Bing and others). Push a build as ONE commit: it compares the sitemap with the commit before |
| `404.html` | Page for broken links (all 4 languages) |

## The pages are generated
Do not edit the HTML by hand. Text and video data live in `site-src/` in the private ops repo (`ui.py` = interface text, `videos.py` = every story in 4 languages, `stories/<slug>.json` = the full story text in 4 languages, `topics.py` = topic pages, `build.py`, `style.css`).
Change those, then run `python3 build.py <this clone>` and `python3 check_site.py <this clone>` (must print OK), check the diff, run the security scan, and open a PR.

## Adding a page for a new video
1. Add the video to `videos.py` (YouTube id, date, duration, era, chapters, summary, key dates, disagreements, public Shorts, sources) in all 4 languages. Facts only from the video's checked fact file and its YouTube description.
   Add `stories/<slug>.json` (the approved script as text, in sections with their start time, in 4 languages) and add the slug to the matching topics in `topics.py`.
2. Build, check, open a PR; Abdel's yes before merging (merging = live at once).
3. Put the page link in the video's YouTube description as «المراجع كاملين: https://maarifalogia.com/videos/<slug>/» (needs Abdel's yes).

## Rules for the text (from the channel's RULES.md)
- Moroccan Darija in Arabic script, the simplest and most common words.
- Every historical fact comes from a source listed on the page. Say clearly where historians disagree.
- Titles use the name people search for (e.g. «معركة وادي المخازن 1578»).
- Videos are embedded from YouTube (`youtube-nocookie.com`), never hosted here.
- No secrets, emails, account names, IDs, verification codes, private links or big media files in this repo: it is public and every file is served on the site. Notes and status go to the private ops repo, never here.
- Scripts: only our own `assets/site.js`, `assets/lang.js` and `assets/search.js` (no innerHTML) and the Cloudflare beacon; the CSP allows `script-src 'self' https://static.cloudflareinsights.com` and `font-src 'self'`.
- Visitor stats: Cloudflare Web Analytics (cookieless, no consent banner; added 2026-12-20, Abdel asked for a visitor dashboard). Every page ends with the beacon `<script>` (copy it from `index.html`) and its CSP allows `script-src https://static.cloudflareinsights.com` and `connect-src https://cloudflareinsights.com`. Apart from our own `assets/site.js`, it is the only script on the site.

## Preview locally
```
python -m http.server 8000
```
then open http://localhost:8000.
