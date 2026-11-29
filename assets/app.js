(function () {
  "use strict";
  var C = window.RPG_CONFIG || {};
  var T = {
    ar: {
      nav_register: "إنشاء حساب", nav_downloads: "التحميل", nav_guide: "طريقة التركيب", nav_news: "الأخبار", nav_support: "الدعم",
      hero_sub: "سيرفر كونكر أونلاين الكلاسيكي - إصدار 5017. تجربة عامة مجانية.",
      status_checking: "بنفحص حالة السيرفر...", status_up: "السيرفر شغال", status_down: "السيرفر مقفول دلوقتي (صيانة)", status_partial: "السيرفر شغال جزئيًا", status_unknown: "مش قادرين نوصل للسيرفر دلوقتي",
      online: "لاعبين أونلاين: {n}",
      cta_register: "إنشاء حساب", cta_download: "تحميل الباتش",
      reg_title: "إنشاء حساب", reg_intro: "الحساب ده هو اللي هتدخل بيه من اللعبة مباشرة. التسجيل مشفّر (HTTPS) والباسورد بيتخزن متشفّر.",
      reg_user: "اسم الحساب", reg_user_hint: "من 4 لـ 15 حرف إنجليزي صغير أو رقم (a-z و 0-9). هتكتبه في اللعبة بالحروف الصغيرة.",
      reg_pass: "الباسورد", reg_pass_hint: "من 6 لـ 15 حرف إنجليزي أو رقم، ومايكونش فيه اسم الحساب.",
      reg_pass2: "تأكيد الباسورد", reg_rules: "أوافق على قوانين السيرفر: ممنوع الغش والبرامج المساعدة، والسيرفر تجريبي وممكن تحصل صيانة أو مسح بيانات.",
      reg_submit: "إنشاء الحساب", reg_sending: "جاري الإنشاء...",
      reg_ok: "تم إنشاء الحساب {u} بنجاح! نزّل الباتش وادخل بالاسم ده من اللعبة.",
      name_free: "الاسم متاح ✓",
      err: {
        name_required: "اكتب اسم الحساب.", name_format: "اسم الحساب لازم يكون من 4 لـ 15 حرف إنجليزي صغير أو رقم بس.",
        name_reserved: "الاسم ده محجوز، اختار اسم تاني.", name_taken: "الاسم ده مستخدم، اختار اسم تاني.",
        pass_format: "الباسورد لازم يكون من 6 لـ 15 حرف إنجليزي أو رقم بس.", pass_mismatch: "الباسورد والتأكيد مش زي بعض.",
        pass_contains_name: "الباسورد مايكونش فيه اسم الحساب.", rules: "لازم توافق على القوانين.",
        too_many_attempts: "محاولات كتير، استنى 10 دقايق وجرّب تاني.", ip_limit: "اتعمل أكتر من حساب من الجهاز ده النهارده. جرّب بكرة.",
        daily_limit: "وصلنا للحد اليومي للتسجيل، جرّب بكرة.", register_closed: "التسجيل مقفول مؤقتًا.",
        https_required: "التسجيل لازم يكون من خلال HTTPS.", bad_request: "في مشكلة في البيانات، جرّب تاني.",
        network: "مش قادرين نوصل لسيرفر التسجيل. اتأكد من النت أو جرّب بعد شوية.", unknown: "حصل خطأ غير متوقع ({c}). جرّب تاني."
      },
      dl_title: "التحميل", dl_patch: "باتش RPG.Conquer", dl_version: "الإصدار", dl_date: "التاريخ", dl_patch_btn: "تحميل الباتش (ZIP)", copy: "نسخ", copied: "اتنسخ",
      dl_client: "كلينت كونكر 5017", dl_client_btn: "تحميل الكلينت", dl_client_soon: "رابط الكلينت هينزل قريب. لو معاك كلينت 5017 تقدر تستخدمه.",
      dl_launcher: "اللانشر", dl_launcher_text: "اللانشر جوه الباتش: شغّل RPG.Conquer.bat. بيختبر الاتصال بالسيرفر، وتختار منه حجم الشاشة، وفيه زرار إنشاء حساب والموقع.",
      guide_title: "طريقة التركيب والدخول",
      g1: "اعمل حساب من فوق (إنشاء حساب).",
      g2: "نزّل كلينت كونكر 5017 وفكّه في فولدر لوحده (مثلاً <code class=k>D:\\Games\\RPG.Conquer</code>).",
      g3: "نزّل الباتش وفك ضغطه <b>جوه فولدر الكلينت</b> جنب <code class=k>Conquer.exe</code>.",
      g4: "دبل كليك على <code class=k>INSTALL-RPG-Patch.bat</code> - بياخد نسخة احتياطية ويركّب الباتش.",
      g5: "شغّل اللعبة من <code class=k>RPG.Conquer.bat</code> (اللانشر) أو <code class=k>RPG.Conquer-direct.bat</code>. ملف اللعبة نفسه <code class=k>Conquer.exe</code>.",
      g6: "اختار سيرفر <b>RPG.Conquer</b> وادخل باسم الحساب بالحروف الصغيرة، واعمل شخصيتك. بعد إنشاء الشخصية اللعبة هتطلب تدخل تاني - ده طبيعي.",
      faq_title: "أسئلة شائعة",
      faq1_q: "بيقولي الباسورد غلط", faq1_a: "اتأكد إن اسم الحساب بالحروف الصغيرة بالظبط زي ما سجلته، وإن الكيبورد إنجليزي ومافيش Caps Lock.",
      faq2_q: "ويندوز منع الملف أو اللانشر مش بيفتح", faq2_a: "كليك يمين على ملف الـ ZIP قبل فك الضغط ← Properties ← علّم Unblock ← OK. أو شغّل RPG.Conquer-direct.bat.",
      faq3_q: "إزاي أتأكد إن الباتش سليم؟", faq3_a: "في PowerShell اكتب: Get-FileHash .\\RPG.Conquer-Client-Patch-v4.4.0.zip -Algorithm SHA256 وقارن الناتج بالبصمة اللي جنب زرار التحميل.",
      faq4_q: "اللعبة بتقفل أو مش بتوصل للسيرفر", faq4_a: "بص على حالة السيرفر فوق. لو شغال، اسمح لـ Conquer.exe في الـ Firewall، وجرّب زرار Test connection في اللانشر.",
      news_title: "آخر الأخبار", news_empty: "مافيش أخبار لسه.",
      sup_title: "الدعم والتواصل", sup_text: "لو قابلتك مشكلة ابعت اسم الحساب واسم الشخصية ووقت المشكلة وصورة للرسالة.", sup_none: "وسائل التواصل هتتحط هنا قريب.",
      footer: "RPG.Conquer سيرفر خاص غير تجاري للهواة."
    },
    en: {
      nav_register: "Register", nav_downloads: "Downloads", nav_guide: "Install guide", nav_news: "News", nav_support: "Support",
      hero_sub: "Classic Conquer Online server - client 5017. Free public trial.",
      status_checking: "Checking the server...", status_up: "Server online", status_down: "Server offline (maintenance)", status_partial: "Server partly online", status_unknown: "Cannot reach the server right now",
      online: "Players online: {n}",
      cta_register: "Create account", cta_download: "Download patch",
      reg_title: "Create an account", reg_intro: "This is the account you log in with in the game. Registration is encrypted (HTTPS) and the password is stored hashed.",
      reg_user: "Account name", reg_user_hint: "4-15 lowercase letters or digits (a-z, 0-9). Type it in lowercase in the game.",
      reg_pass: "Password", reg_pass_hint: "6-15 letters or digits, must not contain the account name.",
      reg_pass2: "Confirm password", reg_rules: "I accept the server rules: no cheating or bots; this is a trial server - maintenance or data resets can happen.",
      reg_submit: "Create account", reg_sending: "Creating...",
      reg_ok: "Account {u} created! Download the patch and log in with this name.",
      name_free: "Name available ✓",
      err: {
        name_required: "Enter an account name.", name_format: "The account name must be 4-15 lowercase letters or digits.",
        name_reserved: "This name is reserved, choose another one.", name_taken: "This name is already taken, choose another one.",
        pass_format: "The password must be 6-15 letters or digits.", pass_mismatch: "The passwords do not match.",
        pass_contains_name: "The password must not contain the account name.", rules: "You must accept the rules.",
        too_many_attempts: "Too many attempts. Wait 10 minutes and try again.", ip_limit: "Too many accounts from this network today. Try tomorrow.",
        daily_limit: "The daily registration limit was reached. Try tomorrow.", register_closed: "Registration is temporarily closed.",
        https_required: "Registration must use HTTPS.", bad_request: "Invalid data, please try again.",
        network: "Cannot reach the registration server. Check your connection or try again later.", unknown: "Unexpected error ({c}). Please try again."
      },
      dl_title: "Downloads", dl_patch: "RPG.Conquer patch", dl_version: "Version", dl_date: "Date", dl_patch_btn: "Download patch (ZIP)", copy: "Copy", copied: "Copied",
      dl_client: "Conquer 5017 client", dl_client_btn: "Download client", dl_client_soon: "The client link is coming soon. You can use any 5017 client you already have.",
      dl_launcher: "Launcher", dl_launcher_text: "The launcher is inside the patch: run RPG.Conquer.bat. It tests the server connection, sets the window size and has Create account / Website buttons.",
      guide_title: "Install and log in",
      g1: "Create your account above (Register).",
      g2: "Download the Conquer 5017 client and extract it to its own folder (for example <code class=k>D:\\Games\\RPG.Conquer</code>).",
      g3: "Download the patch and extract it <b>inside the client folder</b>, next to <code class=k>Conquer.exe</code>.",
      g4: "Double-click <code class=k>INSTALL-RPG-Patch.bat</code> - it backs up the old files and installs the patch.",
      g5: "Start the game with <code class=k>RPG.Conquer.bat</code> (launcher) or <code class=k>RPG.Conquer-direct.bat</code>. The game file itself is <code class=k>Conquer.exe</code>.",
      g6: "Choose the server <b>RPG.Conquer</b>, log in with your account name in lowercase and create your character. After creating it the game asks you to log in again - that is normal.",
      faq_title: "FAQ",
      faq1_q: "It says the password is wrong", faq1_a: "Type the account name exactly as registered, in lowercase, with an English keyboard and Caps Lock off.",
      faq2_q: "Windows blocked a file / the launcher does not open", faq2_a: "Before extracting: right-click the ZIP > Properties > tick Unblock > OK. Or use RPG.Conquer-direct.bat.",
      faq3_q: "How do I verify the patch?", faq3_a: "In PowerShell: Get-FileHash .\\RPG.Conquer-Client-Patch-v4.4.0.zip -Algorithm SHA256 and compare it with the checksum next to the download button.",
      faq4_q: "The game closes or cannot connect", faq4_a: "Check the server status above. If it is online, allow Conquer.exe in your firewall and try Test connection in the launcher.",
      news_title: "Latest news", news_empty: "No news yet.",
      sup_title: "Support", sup_text: "If something goes wrong, send your account name, character name, the time and a screenshot of the message.", sup_none: "Contact channels will be added here soon.",
      footer: "RPG.Conquer is a private, non-commercial fan server."
    }
  };

  var lang = "ar";
  try { lang = localStorage.getItem("rpg-lang") || (navigator.language || "ar").slice(0, 2); } catch (e) {}
  if (!T[lang]) lang = "ar";
  var lastStatus = null, news = null;

  function t(k) { return T[lang][k] != null ? T[lang][k] : k; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function fmt(s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ""; }); }

  function apply() {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    var els = document.querySelectorAll("[data-t]");
    for (var i = 0; i < els.length; i++) els[i].innerHTML = t(els[i].getAttribute("data-t"));
    $("lang").textContent = lang === "ar" ? "English" : "العربية";
    fillDownloads(); showStatus(lastStatus); showNews(); fillSupport();
  }

  function fillDownloads() {
    var p = C.patch || {};
    $("p-ver").textContent = p.version || "";
    $("p-date").textContent = p.date || "";
    $("p-size").textContent = p.size || "";
    $("p-link").href = p.file || "#";
    $("p-sha").textContent = p.sha256 || "";
    var c = C.client || {};
    if (c.url) {
      $("c-link").href = c.url; $("c-link").classList.remove("disabled"); $("c-soon").style.display = "none";
      $("c-info").textContent = [c.version, c.date, c.size].filter(Boolean).join(" · ");
    } else {
      $("c-link").classList.add("disabled"); $("c-link").removeAttribute("href"); $("c-soon").style.display = "";
      $("c-info").textContent = "Conquer Online " + (c.version || "5017");
    }
  }

  function showStatus(s) {
    var dot = $("st-dot"), txt = $("st-text"), on = $("st-online");
    dot.className = "dot"; on.textContent = "";
    if (s === null) { txt.textContent = t("status_checking"); return; }
    if (!s) { txt.textContent = t("status_unknown"); dot.className = "dot down"; return; }
    if (s.login && s.game) { txt.textContent = t("status_up"); dot.className = "dot up"; }
    else if (s.login || s.game) { txt.textContent = t("status_partial"); dot.className = "dot down"; }
    else { txt.textContent = t("status_down"); dot.className = "dot down"; }
    if (s.online >= 0) on.textContent = "· " + fmt(t("online"), { n: s.online });
    if (s.register_open === false) { $("r-submit").disabled = true; setResult(false, T[lang].err.register_closed); }
  }

  function loadStatus() {
    fetch(C.apiBase + "/api/status", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (s) { lastStatus = s; showStatus(s); })
      .catch(function () { lastStatus = false; showStatus(false); });
  }

  function showNews() {
    var box = $("news-list");
    if (!news) { box.innerHTML = ""; return; }
    if (!news.length) { box.innerHTML = "<p class=muted>" + esc(t("news_empty")) + "</p>"; return; }
    box.innerHTML = news.map(function (n) {
      var x = n[lang] || n.en || n.ar || {};
      return "<article class=news-item><time>" + esc(n.date || "") + "</time><h3>" + esc(x.title || "") + "</h3><p>" + esc(x.text || "") + "</p></article>";
    }).join("");
  }

  function fillSupport() {
    var s = C.support || {}, items = [];
    if (s.discord) items.push('<li><a class=btn href="' + esc(s.discord) + '" rel="noopener" target="_blank">Discord</a></li>');
    if (s.facebook) items.push('<li><a class=btn href="' + esc(s.facebook) + '" rel="noopener" target="_blank">Facebook</a></li>');
    if (s.whatsapp) items.push('<li><a class=btn href="' + esc(s.whatsapp) + '" rel="noopener" target="_blank">WhatsApp</a></li>');
    if (s.email) items.push('<li><a class=btn href="mailto:' + esc(s.email) + '">' + esc(s.email) + "</a></li>");
    $("sup-list").innerHTML = items.join("");
    $("sup-none").style.display = items.length ? "none" : "";
  }

  // ---------------- registration
  var NAME = /^[a-z0-9]{4,15}$/, PASS = /^[A-Za-z0-9]{6,15}$/;
  function setResult(ok, text) { var r = $("r-result"); r.className = "result " + (ok ? "ok" : "err"); r.textContent = text; }
  function errText(code, http) { var e = T[lang].err; return e[code] || fmt(e.unknown, { c: code || http || "?" }); }

  var checkTimer = null;
  $("r-user").addEventListener("input", function () {
    var u = this.value = this.value.toLowerCase().replace(/\s/g, "");
    var m = $("r-user-msg"); m.textContent = ""; m.className = "msg";
    clearTimeout(checkTimer);
    if (!u) return;
    if (!NAME.test(u)) { m.textContent = T[lang].err.name_format; m.className = "msg bad"; return; }
    checkTimer = setTimeout(function () {
      fetch(C.apiBase + "/api/check?user=" + encodeURIComponent(u), { cache: "no-store" })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          if ($("r-user").value !== u) return;
          if (d.free) { m.textContent = t("name_free"); m.className = "msg good"; }
          else { m.textContent = errText(d.reason); m.className = "msg bad"; }
        }).catch(function () {});
    }, 450);
  });

  $("regform").addEventListener("submit", function (ev) {
    ev.preventDefault();
    var u = $("r-user").value.trim().toLowerCase(), p = $("r-pass").value, p2 = $("r-pass2").value, e = T[lang].err;
    if (!u) return setResult(false, e.name_required);
    if (!NAME.test(u) || u.indexOf("new") === 0) return setResult(false, u.indexOf("new") === 0 ? e.name_reserved : e.name_format);
    if (!PASS.test(p)) return setResult(false, e.pass_format);
    if (p !== p2) return setResult(false, e.pass_mismatch);
    if (p.toLowerCase().indexOf(u) >= 0) return setResult(false, e.pass_contains_name);
    if (!$("r-rules").checked) return setResult(false, e.rules);
    var btn = $("r-submit"); btn.disabled = true; btn.textContent = t("reg_sending");
    $("r-result").className = "result"; $("r-result").textContent = "";
    fetch(C.apiBase + "/api/register", {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ user: u, pass: p, pass2: p2, website: $("r-website").value })
    }).then(function (r) {
      return r.json().then(function (d) { return { http: r.status, d: d }; }, function () { return { http: r.status, d: {} }; });
    }).then(function (x) {
      if (x.d && x.d.ok) {
        setResult(true, fmt(t("reg_ok"), { u: x.d.user }));
        $("r-pass").value = ""; $("r-pass2").value = ""; $("r-user-msg").textContent = "";
      } else setResult(false, errText(x.d && x.d.error, x.http));
    }).catch(function () { setResult(false, e.network); })
      .then(function () { btn.disabled = false; btn.textContent = t("reg_submit"); });
  });

  $("p-copy").addEventListener("click", function () {
    var b = this, v = (C.patch || {}).sha256 || "";
    try { navigator.clipboard.writeText(v).then(function () { b.textContent = t("copied"); setTimeout(function () { b.textContent = t("copy"); }, 1500); }); } catch (e) {}
  });

  $("lang").addEventListener("click", function () {
    lang = lang === "ar" ? "en" : "ar";
    try { localStorage.setItem("rpg-lang", lang); } catch (e) {}
    apply();
  });

  fetch("news.json", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (n) { news = n; showNews(); }).catch(function () { news = []; showNews(); });
  apply();
  loadStatus();
  setInterval(loadStatus, 60000);
})();
