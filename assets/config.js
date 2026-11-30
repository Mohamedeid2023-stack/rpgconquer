// RPG.Conquer website settings. Edit this file to change links, versions, the schedule or the launch date.
window.RPG_CONFIG = {
  // HTTPS registration / status / rankings service on the game server
  apiBase: "https://188.191.96.70",

  phase: "beta",                 // "beta" = Open Beta (data may be reset before the official launch), "live" = official
  launch: "",                    // official launch date for the countdown, e.g. "2026-12-05T20:00:00+02:00"; empty = no countdown
  timezone: "Africa/Cairo",      // all times on the site are in this zone
  timezoneLabel: { ar: "بتوقيت القاهرة", en: "Cairo time (UTC+2)" },

  server: { name: "RPG.Conquer", version: "2.3.1-trial", ip: "188.191.96.70", loginPort: 9958, client: "Conquer Online 5017" },

  patch: {
    version: "4.5.0",
    date: "2026-11-30",
    file: "downloads/RPG.Conquer-Client-Patch-v4.5.0.zip",
    size: "634 KB",
    sha256: "0170ccb0368d06156b4a259dadf09abf5a2068f7d18a1a5ecf6cf79cf45caa4f"
  },
  // the launcher is inside the patch (RPG.Conquer.bat -> RPGLauncher.ps1)
  launcher: { version: "4.5.0", file: "RPG.Conquer.bat" },
  // full 5017 client: leave url empty until the upload link is ready ("coming soon" is shown)
  client: { url: "", version: "5017", date: "", size: "" },

  // events: times in "timezone"; every = minutes between starts (from midnight, + offset), times = fixed list
  schedule: [
    { key: "hunt",       every: 30,  duration: 15, tested: true },
    { key: "happy",      times: ["21:00"], duration: 60, tested: true },
    { key: "happyfri",   times: ["18:00"], days: "fri", duration: 120, tested: true },
    { key: "guildwar",   every: 120, duration: 90, tested: false },
    { key: "tournament", every: 180, offset: 120, duration: 30, tested: false },
    { key: "daily",      times: ["00:00"], tested: true }
  ],

  // real screenshots from our server: { src: "assets/shots/twincity.jpg", ar: "...", en: "..." }
  screenshots: [],

  // support / community links; empty values are hidden
  support: { discord: "", facebook: "", email: "", whatsapp: "" }
};
