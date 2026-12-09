/*!
 * RIEMER Toolbox – Lizenz-Loader
 * Copyright (c) 2026 Peter Riemer – Alle Rechte vorbehalten.
 *
 * Einbindung in einer Tool-Seite:
 *   <script src="../lizenz/loader.js" data-tool="pptx-manager" data-name="PPTX Manager"></script>
 *
 * Der eigentliche Tool-Code liegt NICHT in diesem Repo, sondern wird nach
 * erfolgreicher Lizenzprüfung vom Server geladen.
 * URL-Parameter ?abmelden entfernt den gespeicherten Schlüssel auf diesem Gerät.
 *
 * Lizenzprüfung einmal pro Tag (Loader 1.1): Nach erfolgreicher Prüfung wird das ausgelieferte Tool
 * für den laufenden Tag auf dem Gerät gemerkt (IndexedDB). Weitere Aufrufe am selben Tag öffnen diese
 * Kopie ohne Serveranfrage. Neu laden (Browser-Reload, am iPhone herunterwischen) oder ?neu prüft
 * sofort und holt die aktuelle Version.
 * Ausnahme Kanal Dev (Regel S-22): Lizenzen bzw. Tools im Kanal Dev werden bei jedem Öffnen geprüft –
 * neue DEV-Versionen kommen sofort, es wird keine Tageskopie angelegt.
 *
 * Loader 1.2 (A-101, Schutz der WebApps):
 *  · Die Tageskopie liegt nur noch VERSCHLÜSSELT im Gerät (AES-GCM 256 über WebCrypto). Der Schlüssel wird aus
 *    Lizenzschlüssel + Geräte-Kennung + Tool abgeleitet (HKDF) und nie gespeichert – ohne beides ist die Kopie wertlos.
 *    Unverschlüsselte Kopien älterer Loader werden beim nächsten Öffnen gelöscht. Ohne WebCrypto: keine Tageskopie.
 *  · Startsperre: Jeder Abruf sendet eine Einmal-Kennung (gate). Der Server baut damit eine Prüfung ins Tool ein –
 *    eine gespeicherte Kopie ohne diesen Loader startet nicht („Bitte über die RIEMER Toolbox öffnen“).
 *  · Demo ohne Schlüssel: data-demo="1" am Skript-Tag zeigt im Anmeldefenster „Demo ohne Lizenz starten“; ?demo an der
 *    Adresse startet die Demo direkt. Der Code kommt vom Lizenzserver (nur für dort freigegebene Tools, z. B. LS.ritl).
 *
 * Loader 1.2.1 – Home-Bildschirm-App (Regel S-29, I-050 ①, A-112):
 *  · Startbild statt weißer Seite: „Lizenz wird geprüft …“ zeigt App-Symbol und Namen auf Hell/Dunkel (kein Weißblitz).
 *  · Verlinkt die Loader-Seite ein Manifest (<link rel="manifest">) und das ausgelieferte Tool nicht, setzt der Loader den Link
 *    (feste URL) in den Tool-Head – document.write ersetzt den <head>, das Manifest bleibt so für „Zum Home-Bildschirm“ erhalten.
 *  · In der App (Standalone): html[data-ritl-app], Streifen unter der Statusleiste (black-translucent), Safe-Area und Hinweis
 *    im Lizenzformular, dass die App einen eigenen Speicher hat. Protokollkennung an den Server bleibt loader: "1.2".
 *  · Offline-Start/Service Worker: noch nicht (eigener Auftrag, Schnitt ③).
 */
(function () {
  "use strict";

  var API = "https://hcluxhlvshydnncprpbl.supabase.co/functions/v1/license-check";
  var script = document.currentScript;
  // Toolbox-Startseite relativ zu loader.js – funktioniert auch, wenn der Loader aus einem anderen Repo eingebunden wird
  var TB_HOME = "https://golfsburg.github.io/riemer-toolbox/";
  try { if (script && script.src) TB_HOME = new URL("../", script.src).href; } catch (e) {}
  var TOOL = script.getAttribute("data-tool");
  var NAME = script.getAttribute("data-name") || TOOL;
  var DEMO = script.getAttribute("data-demo") === "1";   // Demo ohne Schlüssel anbieten (A-101)
  var KEY_STORE = "riemer-lizenz:" + TOOL;
  var GLOBAL_KEY = "riemer-lizenz";      // gesetzt durch die Anmeldung in myTOOLBOX.ritl
  var EMAIL_STORE = "riemer-email";
  var DEVICE_STORE = "riemer-geraet";
  var CACHE_DB = "riemer-lizenz-cache";   // IndexedDB: Tool-HTML des Tages je Tool (verschlüsselt, Loader 1.2)
  var LOADER_VERSION = "1.2";

  var MESSAGES = {
    invalid_key: "Dieser Lizenzschlüssel ist ungültig.",
    invalid_login: "Lizenzschlüssel und E-Mail-Adresse passen nicht zusammen.",
    email_required: "Bitte gib die E-Mail-Adresse ein, auf die diese Lizenz ausgestellt ist.",
    invalid_email: "Bitte gib eine gültige E-Mail-Adresse ein.",
    revoked: "Diese Lizenz wurde deaktiviert.",
    expired: "Diese Lizenz ist abgelaufen.",
    tool_not_licensed: "Diese Lizenz gilt nicht für " + NAME + ".",
    tool_not_found: "Dieses Tool ist derzeit nicht verfügbar.",
    device_limit: "Die maximale Anzahl an Geräten für diese Lizenz ist erreicht.",
    server_error: "Serverfehler – bitte später erneut versuchen.",
    network: "Keine Verbindung zum Lizenzserver. Bitte Internetverbindung prüfen."
  };

  function store(k, v) {
    try {
      if (v === undefined) return localStorage.getItem(k);
      if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v);
    } catch (e) { return null; }
  }

  function deviceId() {
    var id = store(DEVICE_STORE);
    if (!id) {
      id = (window.crypto && crypto.randomUUID) ? crypto.randomUUID()
         : "d-" + Date.now().toString(36) + Math.random().toString(36).slice(2);
      store(DEVICE_STORE, id);
    }
    return id;
  }

  /* Schlüsselformat RITL-XXXX-XXXX-XXXX-XXXX (alte Schlüssel RT-… werden umgeschrieben) */
  function formatKey(v) {
    var raw = String(v || "").toUpperCase().replace(/[^A-Z0-9]/g, "");
    if (raw.indexOf("RITL") === 0) raw = raw.slice(4);
    else if (raw.indexOf("RT") === 0) raw = raw.slice(2);
    var parts = raw.slice(0, 16).match(/.{1,4}/g) || [];
    return parts.length ? "RITL-" + parts.join("-") : "";
  }

  /* Passwortmanager: E-Mail = Benutzername, Lizenzschlüssel = Passwort */
  function offerSave(email, key) {
    try {
      if (window.PasswordCredential && navigator.credentials && navigator.credentials.store) {
        var c = new PasswordCredential({ id: email, password: key, name: "RIEMER Tools – " + NAME });
        return Promise.race([
          navigator.credentials.store(c).catch(function () {}),
          new Promise(function (r) { setTimeout(r, 1500); })
        ]);
      }
    } catch (e) {}
    return Promise.resolve();
  }

  /* ── Tageskopie (IndexedDB) – Fehler führen immer zur normalen Prüfung ── */
  function today() {
    var d = new Date();
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }
  function cacheDb() {
    return new Promise(function (ok, fail) {
      if (!window.indexedDB) return fail();
      var rq = indexedDB.open(CACHE_DB, 1);
      rq.onupgradeneeded = function () { rq.result.createObjectStore("tools"); };
      rq.onsuccess = function () { ok(rq.result); };
      rq.onerror = rq.onblocked = function () { fail(); };
    });
  }
  function cacheOp(mode, fn) {
    var t = new Promise(function (_, fail) { setTimeout(fail, 1500); });
    return Promise.race([t, cacheDb().then(function (db) {
      return new Promise(function (ok, fail) {
        var tx = db.transaction("tools", mode), rq = fn(tx.objectStore("tools"));
        tx.oncomplete = function () { ok(rq && rq.result); db.close(); };
        tx.onerror = tx.onabort = function () { fail(); db.close(); };
      });
    })]);
  }
  function cacheGet() { return cacheOp("readonly", function (st) { return st.get(TOOL); }); }
  function cacheDrop() { return cacheOp("readwrite", function (st) { st.delete(TOOL); }).catch(function () {}); }

  /* Verschlüsselung der Tageskopie (Loader 1.2): AES-GCM, Schlüssel = HKDF(Lizenzschlüssel | Gerät | Tool) */
  var subtle = window.crypto && crypto.subtle && window.TextEncoder ? crypto.subtle : null;
  function u8(s) { return new TextEncoder().encode(s); }
  function hex(buf) {
    return Array.prototype.map.call(new Uint8Array(buf), function (b) { return ("0" + b.toString(16)).slice(-2); }).join("");
  }
  function keyHash(key) { return subtle.digest("SHA-256", u8("riemer-lizenz-cache|" + TOOL + "|" + key)).then(hex); }
  function cacheKey(key) {
    return subtle.importKey("raw", u8(key + "|" + deviceId() + "|" + TOOL), "HKDF", false, ["deriveKey"]).then(function (base) {
      return subtle.deriveKey({ name: "HKDF", hash: "SHA-256", salt: u8("riemer-lizenz-cache/v2"), info: u8(TOOL) },
        base, { name: "AES-GCM", length: 256 }, false, ["encrypt", "decrypt"]);
    });
  }
  function cachePut(key, payload) {
    if (!subtle) return cacheDrop();   // ohne WebCrypto keine Kopie (nie im Klartext ablegen)
    var iv = crypto.getRandomValues(new Uint8Array(12));
    return Promise.all([cacheKey(key), keyHash(key)]).then(function (r) {
      return subtle.encrypt({ name: "AES-GCM", iv: iv }, r[0], u8(JSON.stringify(payload))).then(function (ct) {
        return cacheOp("readwrite", function (st) { st.put({ v: 2, day: today(), kh: r[1], iv: iv, ct: ct, at: Date.now() }, TOOL); });
      });
    }).catch(function () { return cacheDrop(); });
  }
  /* Tageskopie öffnen → { html, gate } oder null (dann normal prüfen) */
  function cacheOpen(key) {
    return cacheGet().then(function (c) {
      if (!c) return null;
      if (c.v !== 2 || !c.ct) { cacheDrop(); return null; }   // unverschlüsselte Kopie (Loader ≤ 1.1) entfernen
      if (c.day !== today() || !subtle) return null;
      return keyHash(key).then(function (kh) {
        if (kh !== c.kh) return null;
        return cacheKey(key).then(function (k) { return subtle.decrypt({ name: "AES-GCM", iv: c.iv }, k, c.ct); })
          .then(function (pt) { var p = JSON.parse(new TextDecoder().decode(pt)); return p && p.html ? p : null; });
      });
    }).catch(function () { return null; });
  }

  /* Startsperre (A-101): Einmal-Kennung je Abruf; das Tool startet nur, wenn der Loader sie vorher gesetzt hat */
  function newGate() {
    var b = new Uint8Array(18);
    try { crypto.getRandomValues(b); } catch (e) { for (var i = 0; i < b.length; i++) b[i] = Math.random() * 256; }
    return btoa(String.fromCharCode.apply(null, b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  /* Neu laden oder ?neu → Kopie übergehen und frisch prüfen */
  function wantsFresh() {
    if (/[?&]neu\b/.test(location.search)) return true;
    try {
      var n = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
      if (n) return n.type === "reload";
      return performance.navigation && performance.navigation.type === 1;
    } catch (e) { return false; }
  }
  var APP = false;
  try { APP = !!(navigator.standalone || (window.matchMedia && matchMedia("(display-mode: standalone)").matches)); } catch (e) {}
  if (APP) document.documentElement.setAttribute("data-ritl-app", "");
  var MANIFEST = (function () { var l = document.querySelector('link[rel="manifest"]'); return l ? l.href : ""; })();
  var ICON = (function () { var l = document.querySelector('link[rel="apple-touch-icon"]'); return l ? l.href : ""; })();
  var APPCSS = 'html[data-ritl-app]::before{content:"";position:fixed;top:0;left:0;right:0;height:env(safe-area-inset-top,0px);background:#1B1F24;z-index:2147483600;pointer-events:none}';
  function withManifest(html) {
    if (!MANIFEST || typeof html !== "string" || /<link[^>]+rel=["']?manifest/i.test(html)) return html;
    var tag = '<link rel="manifest" href="' + MANIFEST + '">';
    return /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, function (m) { return m + tag; }) : html;
  }
  /* Startbild während der Prüfung: App-Symbol + Name auf Hell/Dunkel (S-29, kein Weißblitz) */
  function splash() {
    var dk = document.documentElement.getAttribute("data-theme") === "dark";
    document.body.innerHTML = '<style>html,body{margin:0;background:' + (dk ? "#1B1F24" : "#FFFFFF") + '}' + APPCSS +
      '.rsp{min-height:100vh;min-height:100dvh;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px;' +
      'font:500 13px/18px ui-monospace,"JetBrains Mono",monospace;letter-spacing:2px;text-transform:uppercase;color:#9AA3AF}' +
      '.rsp img{width:84px;height:84px;border-radius:19px;box-shadow:0 6px 24px rgba(0,0,0,' + (dk ? ".5" : ".14") + ')}' +
      '.rsp b{font:800 20px/1.2 system-ui,sans-serif;letter-spacing:-.01em;text-transform:none;color:' + (dk ? "#F4F5F7" : "#1B1F24") + '}</style>' +
      '<div class="rsp" role="status">' + (ICON ? '<img src="' + ICON + '" alt="">' : "") + "<b>" + NAME + "</b><span>Lizenz wird geprüft …</span></div>";
  }
  function show(html, gate) {
    html = withManifest(html);
    if (gate) {
      try { Object.defineProperty(window, "__ritlGate", { value: gate, configurable: true }); } catch (e) { window.__ritlGate = gate; }
      try { sessionStorage.setItem("ritl-gate:" + TOOL, gate); } catch (e) {}
    }
    document.open();
    document.write(html);
    document.close();
  }

  var EYE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
  var EYE_OFF = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.1M6.6 6.6C3.8 8.4 2 12 2 12s3.5 7 10 7c1.8 0 3.4-.5 4.8-1.3"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';

  if (/[?&]abmelden\b/.test(location.search)) { store(KEY_STORE, null); store(GLOBAL_KEY, null); cacheDrop(); }

  (function () {
    var t = store("riemer-theme");
    if (t !== "light" && t !== "dark") t = (window.matchMedia && matchMedia("(prefers-color-scheme: dark)").matches) ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", t);
  })();

  function render(msg, typed, typedEmail) {
    document.title = NAME + " – Lizenz erforderlich";
    document.body.innerHTML =
      '<link rel="stylesheet" href="https://golfsburg.github.io/riemer-toolbox/fonts/fonts.css">' +
      '<style>' +
      ':root{--brand:#1F5FC2;--accent-text:#1F5FC2;--ink:#1B1F24;--muted:#5F6773;--surface:#FFFFFF;--surface-muted:#F4F5F7;' +
      '--line:#E3E6EB;--field:#FFFFFF;--danger:#B42318;--sans:"Inter",system-ui,sans-serif;--mono:"JetBrains Mono",ui-monospace,monospace;color-scheme:light}' +
      '[data-theme="dark"]{--accent-text:#6EA2FF;--ink:#F4F5F7;--muted:#9AA3AF;--surface:#1B1F24;--surface-muted:#23272E;' +
      '--line:#323843;--field:#1B1F24;--danger:#F97066;color-scheme:dark}' +
      APPCSS + 'html{background:var(--surface)}' +
      '*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;padding:max(16px,env(safe-area-inset-top,0px)) 16px max(16px,env(safe-area-inset-bottom,0px));' +
      'font:400 14px/20px var(--sans);background:var(--surface);color:var(--ink)}' +
      '.card{background:var(--surface-muted);width:100%;max-width:440px;padding:40px;border-radius:16px;border:1px solid var(--line)}' +
      '.tblink{display:inline-flex;line-height:0;border-radius:10px;margin-bottom:16px}.tblink:focus-visible{outline:2px solid var(--brand);outline-offset:2px}' +
      '.eyebrow{margin:0 0 8px;font:500 12px/16px var(--mono);letter-spacing:2px;text-transform:uppercase;color:var(--muted)}' +
      'h1{margin:0 0 8px;font:800 24px/30px var(--sans);letter-spacing:-.5px}h1 span{color:var(--accent-text)}' +
      '.sub{margin:0 0 24px;color:var(--muted)}' +
      'label{display:block;font:500 12px/16px var(--mono);letter-spacing:1px;text-transform:uppercase;color:var(--muted);margin-bottom:6px}' +
      'input{width:100%;padding:12px 14px;font:500 17px/24px var(--mono);letter-spacing:1px;' +
      'border:1px solid var(--line);border-radius:8px;background:var(--field);color:inherit}' +
      '#em{font:400 16px/24px var(--sans);letter-spacing:0}' +
      'input:focus{outline:2px solid var(--brand);outline-offset:0;border-color:transparent}' +
      '.field{position:relative}.field input{padding-right:52px}' +
      '.eye{position:absolute;top:50%;right:6px;transform:translateY(-50%);margin:0;width:40px;height:40px;padding:0;border:0;' +
      'border-radius:6px;background:transparent;color:var(--muted);display:flex;align-items:center;justify-content:center}' +
      '.eye:hover{background:transparent;color:var(--accent-text)}.eye:focus-visible{outline:2px solid var(--brand)}.eye svg{width:20px;height:20px}' +
      '.vh{position:absolute!important;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}' +
      'button{margin-top:16px;width:100%;padding:12px;border:0;border-radius:8px;background:var(--brand);' +
      'color:#fff;font:700 15px/20px var(--sans);cursor:pointer}button:hover{background:#1a52a8}button:disabled{opacity:.6;cursor:wait}' +
      'button.alt{background:transparent;color:var(--accent-text);border:1px solid var(--line);font-weight:600}button.alt:hover{background:var(--surface)}' +
      '.or{margin:16px 0 0;text-align:center;font-size:13px;color:var(--muted)}' +
      '.err{margin-top:16px;padding:10px 12px;border-radius:3px;background:color-mix(in srgb,var(--danger) 14%,transparent);color:var(--danger)}' +
      '.appnote{margin:-12px 0 20px;padding:10px 12px;border-radius:8px;background:var(--surface);border:1px solid var(--line);color:var(--muted);font-size:13px}' +
      '.foot{margin-top:24px;font-size:13px;color:var(--muted);text-align:center}.foot a{color:var(--muted)}.foot a:hover{color:var(--accent-text)}' +
      '</style>' +
      '<form class="card" id="f" method="post" action="#">' +
      '<a class="tblink" href="' + TB_HOME + '" title="RIEMER Toolbox – alle Tools" aria-label="Zur RIEMER Toolbox"><svg width="44" height="44" viewBox="0 0 48 48" aria-hidden="true"><rect x="4" y="4" width="18" height="18" rx="5" fill="#C9DAF5"/><rect x="26" y="4" width="18" height="18" rx="5" fill="#8FB0E3"/><rect x="4" y="26" width="18" height="18" rx="5" fill="#8FB0E3"/><rect x="26" y="26" width="18" height="18" rx="5" fill="#1F5FC2"/><rect x="31" y="33.5" width="8" height="3" rx="1.5" fill="#FFFFFF"/><rect x="33.5" y="31" width="3" height="8" rx="1.5" fill="#FFFFFF"/></svg></a>' +
      '<p class="eyebrow">RIEMER Tools · 🔒 Lizenz</p>' +
      '<h1>' + NAME + '</h1>' +
      '<p class="sub">Für dieses Tool ist eine gültige Lizenz erforderlich.</p>' +
      (APP ? '<p class="appnote">Die App vom Home-Bildschirm hat einen eigenen Speicher, getrennt von Safari: Lizenz hier einmal eingeben. Deine Daten übernimmst du danach im Tool über „Backup“.</p>' : '') +
      '<label for="em">E-Mail-Adresse</label>' +
      '<input id="em" type="email" name="email" autocomplete="username" placeholder="name@firma.at" spellcheck="false" autocapitalize="off" required>' +
      '<label for="k" style="margin-top:14px">Lizenzschlüssel</label>' +
      '<div class="field"><input id="k" type="password" name="password" autocomplete="current-password" placeholder="RITL-XXXX-XXXX-XXXX-XXXX" spellcheck="false" autocapitalize="characters" required>' +
      '<button class="eye" id="eye" type="button" aria-label="Lizenzschlüssel anzeigen" aria-pressed="false" title="Anzeigen">' + EYE + '</button></div>' +
      '<button id="b" type="submit">Freischalten</button>' +
      (msg ? '<div class="err">' + msg + '</div>' : '') +
      (DEMO ? '<p class="or">Noch keine Lizenz?</p><button id="demo" class="alt" type="button" style="margin-top:8px">Demo ohne Lizenz starten</button>' : '') +
      '<div class="foot">Lizenz anfragen: <a href="mailto:toolbox@riemer.co">toolbox@riemer.co</a> · ' +
      '<a href="' + TB_HOME + '">RIEMER Toolbox</a></div>' +
      '</form>';

    var input = document.getElementById("k");
    var em = document.getElementById("em");
    input.value = formatKey(typed || store(KEY_STORE) || store(GLOBAL_KEY) || "");
    em.value = typedEmail || store(EMAIL_STORE) || "";
    input.addEventListener("input", function () { input.value = formatKey(input.value); });
    var eye = document.getElementById("eye");
    eye.addEventListener("click", function () {
      var show = input.type === "password";
      input.type = show ? "text" : "password";
      eye.innerHTML = show ? EYE_OFF : EYE;
      eye.setAttribute("aria-pressed", show ? "true" : "false");
      eye.setAttribute("aria-label", show ? "Lizenzschlüssel verbergen" : "Lizenzschlüssel anzeigen");
      eye.title = show ? "Verbergen" : "Anzeigen";
      input.focus();
    });
    if (DEMO) document.getElementById("demo").addEventListener("click", startDemo);
    document.getElementById("f").addEventListener("submit", function (e) {
      e.preventDefault();
      unlock(formatKey(input.value), em.value.trim(), true);
    });
    (em.value ? input : em).focus();
  }

  function unlock(key, email, fromForm) {
    var btn = document.getElementById("b");
    if (btn) { btn.disabled = true; btn.textContent = "Prüfe Lizenz …"; }

    var gate = newGate();
    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: key, tool: TOOL, device: deviceId(), email: email || null, gate: gate, loader: LOADER_VERSION })
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (res && res.ok && res.html) {
          store(KEY_STORE, key);
          if (email) store(EMAIL_STORE, email);
          Promise.all([
            // S-22: Kanal Dev ausgenommen – keine Tageskopie, jedes Öffnen prüft
            (res.license_channel || res.channel) === "dev" ? cacheDrop() : cachePut(key, { html: res.html, gate: gate }),
            fromForm && email ? offerSave(email, key) : Promise.resolve()
          ]).then(function () { show(res.html, gate); });
        } else {
          var code = (res && res.error) || "server_error";
          if (["invalid_key", "revoked", "expired", "tool_not_licensed"].indexOf(code) >= 0) {
            store(KEY_STORE, null);
            if (store(GLOBAL_KEY) === key) store(GLOBAL_KEY, null);
          }
          cacheDrop();
          var keep = fromForm || code === "email_required" || code === "invalid_login" || code === "device_limit";
          render(MESSAGES[code] || MESSAGES.server_error, keep ? key : "", email);
        }
      })
      .catch(function () { render(MESSAGES.network, key, email); });
  }

  /* Demo ohne Schlüssel (A-101): Code vom Lizenzserver, keine Tageskopie, mit Startsperre */
  function startDemo() {
    var btn = document.getElementById("demo");
    if (btn) { btn.disabled = true; btn.textContent = "Demo wird geladen …"; }
    else document.body.innerHTML = '<p style="font:500 13px/18px ui-monospace,monospace;letter-spacing:2px;text-transform:uppercase;text-align:center;margin-top:40vh;color:#9AA3AF">Demo wird geladen …</p>';
    var gate = newGate();
    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ tool: TOOL, device: deviceId(), demo: true, gate: gate, loader: LOADER_VERSION })
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (res && res.ok && res.html) show(res.html, gate);
        else render(MESSAGES[(res && res.error) || "server_error"] || MESSAGES.server_error);
      })
      .catch(function () { render(MESSAGES.network); });
  }

  function start() {
    if (DEMO && /[?&]demo\b/.test(location.search)) return startDemo();
    var saved = store(KEY_STORE) || store(GLOBAL_KEY);
    if (saved && formatKey(saved) !== saved) { saved = formatKey(saved); store(KEY_STORE, saved); }
    if (saved) {
      var check = function () {
        splash();
        unlock(saved, store(EMAIL_STORE), false);
      };
      if (wantsFresh()) return check();
      // Heute schon geprüft (gleicher Schlüssel)? → Tageskopie öffnen, ohne Server
      cacheOpen(saved).then(function (c) {
        if (c) show(c.html, c.gate); else check();
      }, check);
    } else {
      cacheDrop();   // kein Schlüssel mehr (z. B. nach „Abmelden“) → Tageskopie verwerfen
      render("");
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
