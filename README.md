# RPG.Conquer website

Static website (GitHub Pages) for the RPG.Conquer Conquer Online 5017 server: account registration, downloads,
install guide, news and support. Arabic and English.

- `assets/config.js` - API address, patch version/date/size/SHA-256, client download link, support contacts.
- `news.json` - news items (`ar` and `en`).
- `downloads/` - the client patch ZIP and `SHA256SUMS.txt`.

Registration and the live server status are served over HTTPS by RpgWeb on the game server (`apiBase`);
this site never stores passwords. Accounts are created only by the server.
