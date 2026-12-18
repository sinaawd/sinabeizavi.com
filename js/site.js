/* SINA BEIZAVI — site behaviour: languages, menu, reveals, lightbox, shop */
(function () {
  "use strict";
  var D = document, root = D.documentElement;
  var LANGS = ["en", "pt", "fr", "fa"];
  var store = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };

  /* ---------- languages ---------- */
  var nodes = [].slice.call(D.querySelectorAll("[data-i18n]"));
  nodes.forEach(function (n) { n._en = n.innerHTML; });
  function t(key, lang) {
    lang = lang || root.lang;
    var d = window.I18N && window.I18N[lang];
    return (d && d[key]) || (window.I18N && window.I18N.en && window.I18N.en[key]) || "";
  }
  function setLang(lang) {
    if (LANGS.indexOf(lang) < 0) lang = "en";
    root.lang = lang;
    root.dir = lang === "fa" ? "rtl" : "ltr";
    var d = (window.I18N && window.I18N[lang]) || {};
    nodes.forEach(function (n) {
      var k = n.getAttribute("data-i18n");
      n.innerHTML = lang === "en" ? n._en : (d[k] || n._en);
    });
    D.querySelectorAll(".langs button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang") === lang));
    });
    store.set("lang", lang);
    D.dispatchEvent(new CustomEvent("langchange"));
  }
  var saved = store.get("lang");
  if (!saved) {
    var nav = (navigator.language || "en").slice(0, 2).toLowerCase();
    saved = nav === "pt" || nav === "fr" || nav === "fa" ? nav : "en";
  }
  D.querySelectorAll(".langs button").forEach(function (b) {
    b.addEventListener("click", function () { setLang(b.getAttribute("data-lang")); });
  });

  /* ---------- header + mobile menu ---------- */
  var top = D.querySelector(".top");
  function onScroll() { if (top) top.classList.toggle("solid", window.scrollY > 40); }
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  var burger = D.querySelector(".burger");
  var lockY = 0;
  /* freeze the page behind the open menu (works on iPhone Safari too) */
  function lockScroll(on) {
    var b = D.body;
    if (on) {
      lockY = window.scrollY;
      b.style.position = "fixed"; b.style.top = -lockY + "px"; b.style.left = "0"; b.style.right = "0"; b.style.width = "100%";
    } else {
      b.style.position = ""; b.style.top = ""; b.style.left = ""; b.style.right = ""; b.style.width = "";
      window.scrollTo({ top: lockY, left: 0, behavior: "instant" });
    }
  }
  function setMenu(open) {
    if (D.body.classList.contains("menu-open") === open) return;
    D.body.classList.toggle("menu-open", open);
    if (burger) burger.setAttribute("aria-expanded", String(open));
    var navEl = D.querySelector(".nav");
    if (open && navEl && top && matchMedia("(max-width: 720px)").matches) navEl.style.top = top.offsetHeight + "px";
    lockScroll(open);
  }
  if (burger) burger.addEventListener("click", function () { setMenu(!D.body.classList.contains("menu-open")); });
  addEventListener("keydown", function (e) { if (e.key === "Escape") setMenu(false); });
  /* close the menu if the screen grows past phone size (e.g. rotating to landscape) */
  matchMedia("(max-width: 1120px)").addEventListener("change", function (m) { if (!m.matches) setMenu(false); });
  addEventListener("pageshow", function () { setMenu(false); });

  /* ---------- missing photos fall back to titled frames ---------- */
  function guard(img) {
    if (img.complete && img.naturalWidth === 0 && img.parentNode) img.parentNode.classList.add("miss");
  }
  D.querySelectorAll(".ph img").forEach(guard);

  /* ---------- reveal on scroll ---------- */
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  function watch(scope) {
    (scope || D).querySelectorAll(".rv:not(.in)").forEach(function (el) { io ? io.observe(el) : el.classList.add("in"); });
  }
  watch();

  /* ---------- lightbox ---------- */
  var lb = D.createElement("div");
  lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true");
  lb.innerHTML = '<button type="button" aria-label="Close">×</button><figure style="margin:0"><img alt=""><p></p></figure>';
  D.body.appendChild(lb);
  var lbImg = lb.querySelector("img"), lbCap = lb.querySelector("p");
  function closeLb() { lb.classList.remove("open"); }
  lb.addEventListener("click", function (e) { if (e.target === lb || e.target.tagName === "BUTTON") closeLb(); });
  D.addEventListener("click", function (e) {
    var z = e.target.closest && e.target.closest(".zoom");
    if (!z || z.classList.contains("miss")) return;
    var img = z.querySelector("img");
    lbImg.src = img.currentSrc || img.src; lbImg.alt = img.alt;
    lbCap.textContent = z.getAttribute("data-t") || "";
    lb.classList.add("open");
  });

  /* ---------- photo swap: tap or Enter toggles on touch / keyboard ---------- */
  D.querySelectorAll(".swap").forEach(function (f) {
    f.addEventListener("click", function () { f.classList.toggle("on"); });
    f.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); f.classList.toggle("on"); } });
    f.addEventListener("mouseleave", function () { f.classList.remove("on"); });
  });

  /* ---------- copy buttons ---------- */
  function copy(text, btn) {
    var done = function () {
      var old = btn.innerHTML; btn.innerHTML = t("ct.copied");
      setTimeout(function () { btn.innerHTML = old; }, 1600);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () {});
  }
  D.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-copy]");
    if (b) copy(b.getAttribute("data-copy"), b);
  });

  /* ======================================================
     SHOP (collect.html)
     ====================================================== */
  var shopEl = D.getElementById("shop");
  if (shopEl && window.SHOP) shop(window.SHOP);

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function imgSrc(f) { return "images/" + f.split("/").map(encodeURIComponent).join("/"); }
  function brl(n) {
    try { return new Intl.NumberFormat(root.lang === "fa" ? "fa-IR" : root.lang === "en" ? "en-US" : root.lang + "-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 }).format(n); }
    catch (e) { return "R$ " + n; }
  }
  function ttl(it) { return (it.titles && it.titles[root.lang]) || it.title; }

  function shop(S) {
    var phys = D.getElementById("phys"), nfts = D.getElementById("nfts");
    var useManifold = !!(S.manifold && S.manifold.clientId && S.manifold.claimJs);

    function card(it, type) {
      var sold = it.status === "sold";
      var price = type === "phys"
        ? (it.price ? brl(it.price) : t("col.req"))
        : t(it.kind === "edition" ? "col.edition" : "col.unique") + " · " + esc(it.series);
      var meta = type === "phys" ? t("col." + it.medium) + " · " + esc(it.size) + " · " + it.year : "";
      var plat = (it.links || (it.url ? [{ label: "Manifold", url: it.url }] : [])).map(function (l) {
        return '<a class="chip" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + ' ↗</a>';
      }).join("");
      return '<article class="work rv" id="' + esc(it.id) + '">' +
        '<figure class="ph zoom" data-t="' + esc(ttl(it)) + '"><img src="' + imgSrc(it.img) + '" alt="' + esc(ttl(it)) + '" loading="lazy" onerror="this.parentNode.classList.add(\'miss\')"></figure>' +
        '<div class="wbody"><h3>' + esc(ttl(it)) + '</h3>' +
        (meta ? '<p class="meta">' + meta + '</p>' : '') +
        '<div class="wfoot"><span class="price">' + (sold ? t("col.sold") : price) + '</span>' +
        (sold ? '' : it.buyUrl
          ? '<a class="btn small" href="' + esc(it.buyUrl) + '" target="_blank" rel="noopener">' + t(type === "phys" ? "col.buy" : "col.collect") + ' <span class="arrow">→</span></a>'
          : '<button type="button" class="btn small" data-buy="' + type + ':' + esc(it.id) + '">' + t(type === "phys" ? "col.buy" : "col.collect") + ' <span class="arrow">→</span></button>') +
        '</div>' + (plat ? '<div class="plat">' + plat + '</div>' : '') + '</div></article>';
    }
    function draw() {
      phys.innerHTML = S.physical.length ? S.physical.map(function (i) { return card(i, "phys"); }).join("") : '<p class="empty">' + t("col.none") + '</p>';
      nfts.innerHTML = S.nfts.map(function (i) { return card(i, "nft"); }).join("");
      watch(shopEl);
    }
    draw();
    D.addEventListener("langchange", draw);

    /* Manifold widgets: claim nodes must exist before the scripts load */
    var holder = D.createElement("div"); holder.hidden = true; D.body.appendChild(holder);
    if (useManifold) {
      var M = S.manifold;
      var conn = D.getElementById("mconnect");
      if (conn) conn.innerHTML = '<div data-widget="m-connect" data-grant-type="signature" data-client-id="' + esc(M.clientId) + '" data-app-name="' + esc(M.appName) + '" data-network="' + esc(M.network) + '"></div>';
      S.nfts.forEach(function (n) {
        if (!n.claimId) return;
        var d = D.createElement("div"); d.id = "claim-" + n.id;
        d.innerHTML = '<div data-widget="m-claim-complete" data-id="' + esc(n.claimId) + '"></div>';
        holder.appendChild(d);
      });
      [M.connectCss, M.claimCss].forEach(function (h) { if (h) { var l = D.createElement("link"); l.rel = "stylesheet"; l.href = h; D.head.appendChild(l); } });
      [M.connectJs, M.claimJs].forEach(function (s) { var sc = D.createElement("script"); sc.src = s; sc.async = false; D.body.appendChild(sc); });
    }

    /* checkout dialog */
    var dlg = D.getElementById("checkout"), box = dlg.querySelector(".cbody");
    var current = null;
    function close() {
      var c = box.querySelector("[id^=claim-]"); if (c) holder.appendChild(c);
      dlg.classList.remove("open"); D.body.style.overflow = "";
    }
    dlg.addEventListener("click", function (e) { if (e.target === dlg || e.target.closest(".cx")) close(); });
    addEventListener("keydown", function (e) { if (e.key === "Escape") { close(); closeLb(); } });

    D.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-buy]");
      if (!b) return;
      var p = b.getAttribute("data-buy").split(":");
      var list = p[0] === "phys" ? S.physical : S.nfts;
      current = { type: p[0], item: list.filter(function (x) { return x.id === p[1]; })[0] };
      open();
    });

    function platLinks(it) {
      return (it.links || (it.url ? [{ label: "Manifold", url: it.url }] : []));
    }
    function open(step) {
      var it = current.item, nft = current.type === "nft";
      var claim = nft && useManifold && it.claimId ? D.getElementById("claim-" + it.id) : null;
      var pixOn = !!(S.pix && S.pix.key);
      var amount = !nft && it.price ? it.price : null;
      var links = nft ? platLinks(it) : [];
      current.step = step || (nft && links.length ? "choose" : "form");
      var h = '<h3>' + esc(ttl(it)) + '</h3>';
      h += '<p class="meta">' + (nft ? t(it.kind === "edition" ? "col.edition" : "col.unique") + " · " + esc(it.series) : (amount ? brl(amount) : t("col.req"))) + '</p>';

      if (current.step === "choose") {
        /* two ways to buy an NFT: directly from the artist, or on its platform */
        h += '<div class="choice">' +
          '<div class="opt direct"><h4>' + t("m.direct") + '</h4><p>' + t("m.directp") + '</p>' +
          '<button type="button" class="btn red" data-step="form">' + t("m.cont") + ' <span class="arrow">→</span></button></div>' +
          '<div class="or" aria-hidden="true"><span>' + t("m.or") + '</span></div>' +
          '<div class="opt"><h4>' + t("m.plat") + '</h4><p>' + t("m.platp") + '</p><div class="links">' +
          links.map(function (l) { return '<a class="btn" href="' + esc(l.url) + '" target="_blank" rel="noopener">' + esc(l.label) + ' ↗</a>'; }).join("") +
          '</div></div></div>';
      } else if (claim) {
        h += '<h4>' + t("m.mint") + '</h4><div class="claimslot"></div>';
      } else {
        if (nft) h += '<p>' + t("m.nfthow") + '</p>';
        if (!nft) {
          h += '<h4>' + t("m.pix") + '</h4>';
          if (pixOn) {
            var code = pixPayload(S.pix, amount, it.id);
            h += '<div class="pix"><div class="qr" id="qr"></div><div><p>' + t("m.pixhow") + '</p>' +
              '<button type="button" class="btn small" data-copy="' + esc(code) + '">' + t("m.copy") + '</button></div></div>';
          } else {
            h += '<p>' + t("m.nopix") + '</p>';
          }
        }
        h += '<form class="order" novalidate>' +
          '<label>' + t("m.name") + '<input id="o-name" name="name" required autocomplete="name"></label>' +
          '<label>' + t("m.email") + '<input id="o-email" name="email" type="email" required autocomplete="email"></label>' +
          (nft ? '<label>' + t("m.wallet") + '<input id="o-wallet" name="wallet" required placeholder="0x… / name.eth" autocomplete="off"></label>'
               : '<label>' + t("m.addr") + '<textarea id="o-addr" name="addr" rows="3" required autocomplete="street-address"></textarea></label>') +
          '<button class="btn red" type="submit">' + t(nft ? "m.reserve" : "m.send") + ' <span class="arrow">→</span></button>' +
          '<p class="sent" hidden>' + t("m.sent") + '</p></form>';
        if (nft && links.length) h += '<button type="button" class="back" data-step="choose">← ' + t("m.back") + '</button>';
      }
      box.innerHTML = h;
      box.querySelectorAll("[data-step]").forEach(function (b) {
        b.addEventListener("click", function () { open(b.getAttribute("data-step")); });
      });
      if (claim && current.step !== "choose") box.querySelector(".claimslot").appendChild(claim);
      if (!nft && pixOn) drawQR(pixPayload(S.pix, amount, it.id));
      var f = box.querySelector("form.order");
      if (f) f.addEventListener("submit", function (ev) {
        ev.preventDefault();
        var bad = [].slice.call(f.querySelectorAll("[required]")).filter(function (x) { return !x.value.trim(); });
        if (bad.length) { bad[0].focus(); return; }
        var v = function (n) { var x = f.querySelector("[name=" + n + "]"); return x ? x.value.trim() : ""; };
        var lines = [
          (nft ? "NFT reservation" : "Order") + ": " + it.title,
          nft ? "Series: " + it.series : "Price: " + (amount ? "R$ " + amount : "on request"),
          "Name: " + v("name"), "Email: " + v("email"),
          nft ? "Wallet: " + v("wallet") : "Address: " + v("addr"),
          !nft && pixOn ? "Payment: PIX" : ""
        ].filter(Boolean);
        location.href = "mailto:" + S.email + "?subject=" + encodeURIComponent((nft ? "NFT — " : "Order — ") + it.title) + "&body=" + encodeURIComponent(lines.join("\n"));
        f.querySelector(".sent").hidden = false;
      });
      if (!dlg.classList.contains("open")) { dlg.classList.add("open"); D.body.style.overflow = "hidden"; }
      var first = box.querySelector(".opt button, input, button"); if (first) setTimeout(function () { first.focus(); }, 60);
    }
    D.addEventListener("langchange", function () { if (dlg.classList.contains("open")) open(current.step); });
  }

  /* ---------- film support box (news.html) ---------- */
  var give = D.getElementById("give");
  if (give && window.SHOP) {
    var drawGive = function () {
      var S = window.SHOP, on = !!(S.pix && S.pix.key), card = S.support && S.support.cardLink;
      var h = "";
      if (on) {
        var code = pixPayload(S.pix, null, "FILM");
        h += '<div class="pix"><div class="qr" id="qr"></div><div><p class="small-note">' + t("w3.pixhow") + '</p>' +
          '<p class="pixkey">PIX <b dir="ltr">' + esc(S.pix.label || S.pix.key) + '</b></p>' +
          '<button type="button" class="chip" data-copy="' + esc(code) + '">' + t("m.copy") + '</button></div></div>';
      }
      h += '<div class="links">';
      if (card) h += '<a class="btn red" href="' + esc(card) + '" target="_blank" rel="noopener">' + t("w3.card") + '</a>';
      if (!on && !card) h += '<a class="btn red" href="mailto:' + esc(S.email) + '?subject=' + encodeURIComponent("Support the new film") + '">' + t("w3.ask") + '</a>';
      h += '</div>';
      if (!on && !card) h = '<p class="small-note">' + t("w3.soon") + '</p>' + h;
      give.innerHTML = h;
      if (on) drawQR(code);
    };
    D.addEventListener("langchange", drawGive);
    drawGive();
  }

  /* ---------- PIX "copia e cola" (BR Code / EMV) ---------- */
  function f(id, v) { v = String(v); return id + (v.length < 10 ? "0" : "") + v.length + v; }
  function plain(s, n) { return String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9 .@+\-_]/g, "").toUpperCase().slice(0, n); }
  function crc16(s) {
    var c = 0xFFFF;
    for (var i = 0; i < s.length; i++) {
      c ^= s.charCodeAt(i) << 8;
      for (var j = 0; j < 8; j++) c = (c & 0x8000) ? ((c << 1) ^ 0x1021) & 0xFFFF : (c << 1) & 0xFFFF;
    }
    return c.toString(16).toUpperCase().padStart(4, "0");
  }
  function pixPayload(p, amount, txid) {
    var s = f("00", "01") + f("26", f("00", "br.gov.bcb.pix") + f("01", p.key.trim())) +
      f("52", "0000") + f("53", "986") + (amount ? f("54", Number(amount).toFixed(2)) : "") +
      f("58", "BR") + f("59", plain(p.name, 25)) + f("60", plain(p.city, 15)) +
      f("62", f("05", (txid || "SITE").replace(/[^A-Za-z0-9]/g, "").slice(0, 25) || "SITE")) + "6304";
    return s + crc16(s);
  }
  function drawQR(code) {
    var go = function () {
      var el = D.getElementById("qr"); if (!el || !window.qrcode) return;
      var q = window.qrcode(0, "M"); q.addData(code); q.make();
      el.innerHTML = q.createSvgTag({ cellSize: 4, margin: 2, scalable: true });
    };
    if (window.qrcode) return go();
    var sc = D.createElement("script");
    sc.src = "js/qrcode.js";
    sc.onload = go; D.body.appendChild(sc);
  }

  setLang(saved);
})();
