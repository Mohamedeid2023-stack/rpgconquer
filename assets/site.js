// RPG.Conquer website: layout, language (ar/en, saved), live status, rankings, schedule, downloads, registration.
(function () {
  "use strict";
  var C = window.RPG_CONFIG || {}, T = window.RPG_I18N || {}, PAGE = document.body.getAttribute("data-page") || "home";
  if (PAGE === "home" && location.hash === "#register") { location.replace("register.html"); return; }   // old launcher link
  var lang = "ar";
  try { lang = localStorage.getItem("rpg-lang") || ((navigator.language || "ar").slice(0, 2) === "ar" ? "ar" : "en"); } catch (e) {}
  if (!T[lang]) lang = "ar";
  var status = null, live = null, news = null;

  function $(id) { return document.getElementById(id); }
  function t(k) { var v = T[lang][k]; return v == null ? (T.en[k] == null ? k : T.en[k]) : v; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fmt(s, o) { return String(s).replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ""; }); }
  function num(n) { try { return Number(n).toLocaleString(lang === "ar" ? "ar-EG" : "en-US"); } catch (e) { return n; } }
  function tz() { return (C.timezoneLabel || {})[lang] || C.timezone; }

  // ---------- layout ----------
  var NAV = [["home", "index.html"], ["register", "register.html"], ["downloads", "downloads.html"], ["guide", "guide.html"], ["world", "world.html"], ["news", "news.html"], ["support", "support.html"]];
  function layout() {
    var h = $("bar");
    if (h) h.innerHTML = '<div class="bar-in"><a class="brand" href="index.html"><img src="assets/crest.svg" alt="" width="44" height="44"><b>RPG.Conquer</b></a>' +
      '<nav class="nav" id="nav">' + NAV.map(function (n) { return '<a href="' + n[1] + '"' + (n[0] === PAGE ? ' class="on"' : "") + ">" + esc(t("nav_" + n[0])) + "</a>"; }).join("") + "</nav>" +
      '<div class="tools"><span class="pill"><span class="dot" id="hdot"></span><span class="ptxt" id="htxt"></span></span>' +
      '<button class="lang" id="lang" type="button">' + esc(t("lang_btn")) + '</button><button class="menu" id="menu" type="button" aria-label="' + esc(t("menu")) + '">&#9776;</button></div></div>';
    var f = $("foot");
    if (f) f.innerHTML = '<div class="foot-in"><div>' + NAV.map(function (n) { return '<a href="' + n[1] + '">' + esc(t("nav_" + n[0])) + "</a>"; }).join("") +
      '<p class="small">' + esc(t("footer")) + '</p></div><img src="assets/crest.svg" alt="" width="54" height="54"></div>';
    $("lang").onclick = function () { lang = lang === "ar" ? "en" : "ar"; try { localStorage.setItem("rpg-lang", lang); } catch (e) {} apply(); };
    $("menu").onclick = function () { $("nav").classList.toggle("open"); };
  }

  function apply() {
    document.documentElement.lang = lang; document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = t("title_" + PAGE);
    layout();
    var els = document.querySelectorAll("[data-t]");
    for (var i = 0; i < els.length; i++) els[i].innerHTML = fmt(t(els[i].getAttribute("data-t")), { tz: esc(tz()) });
    showStatus(); phase(); downloads(); schedule(); rankings(); showNews(); support(); gallery(); countdown();
  }

  // ---------- status ----------
  function showStatus() {
    var s = status, cls = "dot", txt = t("st_checking");
    if (s === false) { cls = "dot down"; txt = t("st_unknown"); }
    else if (s) {
      if (s.login && s.game) { cls = "dot up"; txt = t("st_up"); } else { cls = "dot down"; txt = s.login || s.game ? t("st_partial") : t("st_down"); }
      if (s.online >= 0) txt += " · " + fmt(t("st_online"), { n: num(s.online) });
    }
    ["hdot", "sdot"].forEach(function (id) { if ($(id)) $(id).className = cls; });
    ["htxt", "stxt"].forEach(function (id) { if ($(id)) $(id).textContent = txt; });
    var box = $("statusTable");
    if (box && s) box.innerHTML = '<div class="kv"><b>' + esc(t("status_login")) + "</b><span>" + esc(s.login ? t("up") : t("down")) + "</span><b>" + esc(t("status_game")) + "</b><span>" + esc(s.game ? t("up") : t("down")) +
      "</span><b>" + esc(t("status_players")) + "</b><span>" + (s.online >= 0 ? num(s.online) : "-") + "</span><b>" + esc(t("status_chars")) + "</b><span>" + (live && live.characters != null ? num(live.characters) : "-") +
      "</span><b>Version</b><span class=ltr>" + esc(s.version || "") + "</span></div>";
    if (s && s.register_open === false && $("r-submit")) { $("r-submit").disabled = true; result(false, T[lang].err.register_closed); }
  }
  function loadStatus() {
    fetch(C.apiBase + "/api/status", { cache: "no-store" }).then(function (r) { return r.json(); })
      .then(function (s) { status = s; showStatus(); }).catch(function () { status = false; showStatus(); });
  }
  function phase() {
    if ($("phase")) $("phase").textContent = C.phase === "live" ? t("phase_live") : t("phase_beta");
    if ($("betaNote")) $("betaNote").style.display = C.phase === "live" ? "none" : "";
  }
  var cdTimer = null;
  function countdown() {
    var box = $("countdown"); if (!box) return;
    if (!C.launch) { box.style.display = "none"; return; }
    var end = new Date(C.launch).getTime();
    function draw() {
      var d = Math.max(0, end - Date.now()), s = Math.floor(d / 1000);
      if (d <= 0) { box.style.display = "none"; return; }
      box.style.display = "";
      box.innerHTML = esc(t("countdown")) + " <b>" + num(Math.floor(s / 86400)) + "</b> " + esc(t("cd_d")) + " <b>" + num(Math.floor(s / 3600) % 24) + "</b> " + esc(t("cd_h")) +
        " <b>" + num(Math.floor(s / 60) % 60) + "</b> " + esc(t("cd_m")) + " <b>" + num(s % 60) + "</b> " + esc(t("cd_s"));
    }
    draw(); clearInterval(cdTimer); cdTimer = setInterval(draw, 1000);
  }

  // ---------- downloads ----------
  function downloads() {
    var p = C.patch || {}, c = C.client || {};
    if ($("p-ver")) {
      $("p-ver").textContent = p.version; $("p-date").textContent = p.date; $("p-size").textContent = p.size; $("p-link").href = p.file; $("p-sha").textContent = p.sha256;
      $("p-cmd").textContent = "Get-FileHash .\\" + (p.file || "").split("/").pop() + " -Algorithm SHA256";
      $("l-ver").textContent = (C.launcher || {}).version || p.version;
      if (c.url) { $("c-link").href = c.url; $("c-link").classList.remove("disabled"); $("c-soon").style.display = "none"; $("c-info").textContent = [c.version, c.date, c.size].filter(Boolean).join(" · "); }
      else { $("c-link").classList.add("disabled"); $("c-link").removeAttribute("href"); $("c-soon").style.display = ""; $("c-info").textContent = "Conquer Online " + (c.version || "5017"); }
      if ($("c-note")) $("c-note").style.display = c.url ? "" : "none";
      if ($("c-shabox")) { $("c-shabox").style.display = c.sha256 ? "" : "none"; $("c-sha").textContent = c.sha256 || ""; }
    }
    var dl = document.querySelectorAll("[data-patch]");
    for (var i = 0; i < dl.length; i++) dl[i].href = (C.patch || {}).file || "downloads.html";
  }

  // ---------- schedule ----------
  function zoneNow() {
    try {
      var parts = new Intl.DateTimeFormat("en-GB", { timeZone: C.timezone, hour12: false, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", weekday: "short" }).formatToParts(new Date());
      var o = {}; parts.forEach(function (x) { o[x.type] = x.value; });
      return { min: (+o.hour % 24) * 60 + (+o.minute), dow: o.weekday.toLowerCase().slice(0, 3) };
    } catch (e) { var d = new Date(); return { min: d.getHours() * 60 + d.getMinutes(), dow: ["sun", "mon", "tue", "wed", "thu", "fri", "sat"][d.getDay()] }; }
  }
  function hm(m) { m = ((m % 1440) + 1440) % 1440; return ("0" + Math.floor(m / 60)).slice(-2) + ":" + ("0" + (m % 60)).slice(-2); }
  function starts(e) {
    if (e.times) return e.times.map(function (x) { var p = x.split(":"); return +p[0] * 60 + (+p[1]); });
    var r = [], off = e.offset || 0; for (var m = off % e.every; m < 1440; m += e.every) r.push(m); return r;
  }
  function nextOf(e, now) {
    var list = starts(e).sort(function (a, b) { return a - b; }), days = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"], di = days.indexOf(now.dow);
    for (var d = 0; d < 8; d++) {
      var dow = days[(di + d) % 7]; if (e.days && e.days.indexOf(dow) < 0) continue;
      for (var i = 0; i < list.length; i++) if (d > 0 || list[i] >= now.min) return { m: list[i], d: d };
    }
    return null;
  }
  function when(e) {
    if (e.every) return (e.every < 60 ? fmt(t("every_min"), { n: e.every }) : e.every === 60 ? t("every_h1") : fmt(t("every_h"), { n: e.every / 60 })) + (e.every >= 60 ? " (" + starts(e).slice(0, 4).map(hm).join(", ") + " …)" : "");
    var tt = e.times.join(", "); return e.days === "fri" ? fmt(t("fri_at"), { t: tt }) : fmt(t("daily_at"), { t: tt });
  }
  function schedule() {
    var box = $("schedule"); if (!box) return;
    var now = zoneNow();
    box.innerHTML = '<div class="tablewrap"><table><thead><tr><th>' + esc(t("ev_name")) + "</th><th>" + esc(t("ev_when")) + "</th><th>" + esc(t("ev_dur")) + "</th><th>" + esc(t("ev_next")) + "</th></tr></thead><tbody>" +
      (C.schedule || []).map(function (e) {
        var n = nextOf(e, now);
        return "<tr><td><b>" + esc(t("ev_" + e.key)) + "</b>" + (e.tested ? '<span class="tick">' + esc(t("tested")) + "</span>" : '<span class="soon">' + esc(t("new_ev")) + "</span>") + "</td><td>" + esc(when(e)) +
          "</td><td>" + (e.duration ? esc(fmt(t("min"), { n: e.duration })) : "-") + "</td><td>" + (n ? "<b class=ltr>" + hm(n.m) + "</b> " + esc(n.d === 0 ? t("today") : t("tomorrow")) : "-") + "</td></tr>";
      }).join("") + "</tbody></table></div>";
  }

  // ---------- rankings ----------
  function table(head, rows) {
    if (!rows.length) return '<p class="muted">' + esc(t("rank_empty")) + "</p>";
    return '<div class="tablewrap"><table><thead><tr>' + head.map(function (h) { return "<th>" + esc(t(h)) + "</th>"; }).join("") + "</tr></thead><tbody>" +
      rows.map(function (r, i) { return '<tr class="rank' + (i + 1) + '"><td>' + num(i + 1) + "</td>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>"; }).join("") + "</tbody></table></div>";
  }
  function rankings() {
    if (!$("rankLevel") || !live) return;
    $("rankLevel").innerHTML = table(["col_rank", "col_name", "col_level", "col_class"], (live.level || []).map(function (r) { return [esc(r.name), num(r.level) + (r.reborn ? " (" + r.reborn + "R)" : ""), esc(r["class"])]; }));
    $("rankCps").innerHTML = table(["col_rank", "col_name", "col_cps"], (live.cps || []).map(function (r) { return [esc(r.name), num(r.cps)]; }));
    $("rankGuilds").innerHTML = table(["col_rank", "col_name", "col_leader", "col_members", "col_fund"], (live.guilds || []).map(function (r) { return [esc(r.name), esc(r.leader), num(r.members), num(r.fund)]; }));
    $("rankHunt").innerHTML = (live.hunt || []).length ? "<ul>" + live.hunt.map(function (h) { return "<li class=ltr>" + esc(h) + "</li>"; }).join("") + "</ul>" : '<p class="muted">' + esc(t("rank_empty")) + "</p>";
    if ($("rankUpdated")) $("rankUpdated").textContent = live.updated ? fmt(t("rank_updated"), { t: live.updated.replace("Z", " UTC") }) : "";
  }
  function loadLive() {
    fetch(C.apiBase + "/api/live", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (d) { live = d; rankings(); showStatus(); }).catch(function () { live = {}; rankings(); });
  }

  // ---------- news ----------
  function showNews() {
    var box = $("newsList"); if (!box || !news) return;
    var max = +(box.getAttribute("data-max") || 50);
    box.innerHTML = news.length ? news.slice(0, max).map(function (n) { var x = n[lang] || n.en || {}; return '<article class="news-item"><time>' + esc(n.date) + "</time><h3>" + esc(x.title) + "</h3><p>" + esc(x.text) + "</p></article>"; }).join("")
      : '<p class="muted">' + esc(t("news_empty")) + "</p>";
  }

  // ---------- support / gallery ----------
  function support() {
    var box = $("supList"); if (!box) return;
    var s = C.support || {}, items = [];
    if (s.discord) items.push('<a class="btn" href="' + esc(s.discord) + '" target="_blank" rel="noopener">Discord</a>');
    if (s.facebook) items.push('<a class="btn" href="' + esc(s.facebook) + '" target="_blank" rel="noopener">Facebook</a>');
    if (s.whatsapp) items.push('<a class="btn" href="' + esc(s.whatsapp) + '" target="_blank" rel="noopener">WhatsApp</a>');
    if (s.email) items.push('<a class="btn" href="mailto:' + esc(s.email) + '">' + esc(s.email) + "</a>");
    box.innerHTML = items.join(" "); $("supNone").style.display = items.length ? "none" : "";
  }
  function gallery() {
    var box = $("gallery"); if (!box) return;
    var shots = C.screenshots || [];
    if (!shots.length) { $("gallerySec").style.display = "none"; return; }
    box.innerHTML = shots.map(function (s) { return '<figure><img loading="lazy" src="' + esc(s.src) + '" alt="' + esc(s[lang] || "") + '"><figcaption>' + esc(s[lang] || "") + "</figcaption></figure>"; }).join("");
  }

  // ---------- registration ----------
  var NAME = /^[a-z0-9]{4,15}$/, PASS = /^[A-Za-z0-9]{6,15}$/;
  function result(ok, html) { var r = $("r-result"); if (!r) return; r.className = "result " + (ok ? "ok" : "err"); r.innerHTML = html; }
  function errText(code, http) { var e = T[lang].err; return esc(e[code] || fmt(e.unknown, { c: code || http || "?" })); }
  function registration() {
    if (!$("regform")) return;
    var timer = null;
    $("r-user").addEventListener("input", function () {
      var u = this.value = this.value.toLowerCase().replace(/\s/g, ""), m = $("r-user-msg");
      m.textContent = ""; m.className = "msg"; clearTimeout(timer);
      if (!u) return;
      if (!NAME.test(u)) { m.textContent = T[lang].err.name_format; m.className = "msg bad"; return; }
      timer = setTimeout(function () {
        fetch(C.apiBase + "/api/check?user=" + encodeURIComponent(u), { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (d) {
          if ($("r-user").value !== u) return;
          if (d.free) { m.textContent = t("name_free"); m.className = "msg good"; } else { m.innerHTML = errText(d.reason); m.className = "msg bad"; }
        }).catch(function () {});
      }, 450);
    });
    $("regform").addEventListener("submit", function (ev) {
      ev.preventDefault();
      var u = $("r-user").value.trim().toLowerCase(), p = $("r-pass").value, p2 = $("r-pass2").value, e = T[lang].err;
      if (!u) return result(false, esc(e.name_required));
      if (u.indexOf("new") === 0) return result(false, esc(e.name_reserved));
      if (!NAME.test(u)) return result(false, esc(e.name_format));
      if (!PASS.test(p)) return result(false, esc(e.pass_format));
      if (p !== p2) return result(false, esc(e.pass_mismatch));
      if (p.toLowerCase().indexOf(u) >= 0) return result(false, esc(e.pass_contains_name));
      if (!$("r-rules").checked) return result(false, esc(e.rules));
      var b = $("r-submit"); b.disabled = true; b.textContent = t("reg_sending"); $("r-result").className = "result"; $("r-result").textContent = "";
      fetch(C.apiBase + "/api/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ user: u, pass: p, pass2: p2, website: $("r-website").value }) })
        .then(function (r) { return r.json().then(function (d) { return { h: r.status, d: d }; }, function () { return { h: r.status, d: {} }; }); })
        .then(function (x) {
          if (x.d && x.d.ok) { result(true, fmt(t("reg_ok"), { u: esc(x.d.user) })); $("r-pass").value = ""; $("r-pass2").value = ""; $("r-user-msg").textContent = ""; }
          else result(false, errText(x.d && x.d.error, x.h));
        }).catch(function () { result(false, esc(e.network)); })
        .then(function () { b.disabled = false; b.textContent = t("reg_submit"); });
    });
  }

  document.addEventListener("click", function (ev) {
    var b = ev.target.closest && ev.target.closest("#p-copy"); if (!b) return;
    try { navigator.clipboard.writeText((C.patch || {}).sha256 || "").then(function () { b.textContent = t("copied"); setTimeout(function () { b.textContent = t("copy"); }, 1500); }); } catch (e) {}
  });

  apply();
  registration();
  loadStatus(); setInterval(loadStatus, 60000);
  if ($("rankLevel") || $("statusTable")) { loadLive(); setInterval(loadLive, 120000); }
  if ($("newsList")) fetch("news.json", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (n) { news = n; showNews(); }).catch(function () { news = []; showNews(); });
})();
