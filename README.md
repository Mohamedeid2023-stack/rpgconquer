# RPG.Conquer website

Main address: **https://rpgconquer.duckdns.org/** (free DuckDNS domain, served by RpgWeb on the game server from
`C:\COPSv6\web`, a copy of this repo). Landing page: **https://rpgconquer.duckdns.org/play.html**.
This GitHub Pages copy is a mirror; both call the API on the domain, so the server IP is not shown anywhere.

Arabic / English site for the RPG.Conquer Conquer Online 5017 server. Static files only; registration, live status and
rankings come from the game server over HTTPS (`apiBase` in `assets/config.js`).

| Page | File |
|---|---|
| Landing page (sign-up) | `play.html` |
| Home | `index.html` |
| Register | `register.html` |
| Downloads | `downloads.html` |
| Getting started | `guide.html` |
| Classes, systems, events | `world.html` |
| News, rankings, status | `news.html` |
| Support, rules, privacy | `support.html` |

## Everyday edits
- **News:** add an item at the top of `news.json` (`date`, `ar` and `en` with `title` and `text`).
- **Links, versions, schedule, launch date, screenshots, support links:** `assets/config.js`
  (`client.url`, `patch.*`, `schedule`, `launch` for the countdown, `screenshots`, `support`).
- **Texts:** `assets/i18n.js` (`ar` and `en` blocks, same keys).
- **New patch:** put the ZIP in `downloads/`, update `patch.version/date/size/sha256` and `downloads/SHA256SUMS.txt`.

Look: `assets/site.css`, background `assets/bg.svg`, crest `assets/crest.svg` (original artwork), fonts Cairo and
Cinzel (SIL Open Font License, `assets/fonts`). Banners: `assets/banner-*.png`.
No cookies, ads or trackers; only the language choice is stored in the browser.
