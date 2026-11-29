// RPG.Conquer website settings - edit these values, no other file needs to change.
window.RPG_CONFIG = {
  // HTTPS address of the registration/status service on the game server (RpgWeb on the VPS)
  apiBase: "https://188.191.96.70",

  server: { name: "RPG.Conquer", version: "2.3.1-trial", ip: "188.191.96.70", loginPort: 9958, client: "Conquer Online 5017" },

  patch: {
    version: "4.4.0",
    date: "2026-11-29",
    file: "downloads/RPG.Conquer-Client-Patch-v4.4.0.zip",
    size: "632 KB",
    sha256: "0032c30d5f4eadaaac2982a7d10d6db9d0802bdb1272d7972b6deaec2d4f6218"
  },

  // Full 5017 client download. Leave url empty until the upload link is ready ("coming soon" is shown).
  client: { url: "", version: "5017", date: "", size: "" },

  // Support contacts shown on the page. Empty values are hidden.
  support: { discord: "", facebook: "", email: "", whatsapp: "" }
};
