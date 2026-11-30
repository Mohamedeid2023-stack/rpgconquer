// RPG.Conquer website settings. Edit this file to change links, versions, the schedule or the launch date.
window.RPG_CONFIG = {
  // the server's web address (free DuckDNS domain); the registration / status / rankings API is on the same address
  site: "https://rpgconquer.duckdns.org",
  apiBase: location.hostname === "rpgconquer.duckdns.org" ? "" : "https://rpgconquer.duckdns.org",

  phase: "beta",                 // "beta" = Open Beta (data may be reset before the official launch), "live" = official
  launch: "",                    // official launch date for the countdown, e.g. "2026-12-05T20:00:00+02:00"; empty = no countdown
  timezone: "Africa/Cairo",      // all times on the site are in this zone
  timezoneLabel: { ar: "بتوقيت القاهرة", en: "Cairo time (UTC+2)" },

  server: { name: "RPG.Conquer", version: "2.4.0-trial", loginPort: 9958, client: "Conquer Online 5017" },

  patch: {
    version: "4.7.0",
    date: "2026-11-30",
    file: "downloads/RPG.Conquer-Client-Patch-v4.7.0.zip",
    size: "816 KB",
    sha256: "c9535f8df911ce70579ebf2ce1e7b5a1ec506eb5c378f53c76ab00202554fa07"
  },
  // the launcher is inside the patch: RPG.Conquer-Setup.exe installs it as RPG.Conquer.exe + Play.exe + desktop shortcut
  launcher: { version: "4.7.0", file: "RPG.Conquer-Setup.exe" },
  // full client = original 5017 client (scanned, version.dat 5017) + our patch, built by tools\build-full-client.ps1, served by RpgWeb from release\
  client: { url: "https://rpgconquer.duckdns.org/download/RPG.Conquer-Full-Client-5017.zip", version: "5017", date: "2026-11-30", size: "399 MB",
            sha256: "4261fc478a958d8b1c6a34652468335d9806b2bb7e86d0376462c3a2278c1eed" },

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
