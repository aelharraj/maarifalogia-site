/* Maarifalogia: play YouTube videos inside the site.
   - [data-mode="inline"]: the thumbnail turns into the player, in place.
   - [data-mode="modal"]: the video opens in a centred pop-up player (<dialog id="player">).
   - [data-seek="N"] (chapters): the main player on the page starts at N seconds.
   - ?t=N in the page address (Google's key moments, shared links): the same, when the page opens.
   Every link still points to YouTube, so without this script the site keeps working.
   No innerHTML: elements are built with createElement / textContent only. */
(function () {
  "use strict";
  var root = document.documentElement;
  var preview = root.hasAttribute("data-preview");
  var ID = /^[A-Za-z0-9_-]{11}$/;
  var LANGS = ["ar", "fr", "en", "es"];
  var PAGE_LANG = LANGS.indexOf(root.lang) >= 0 ? root.lang : "ar";
  var KEY = "maarifalogia-lang";

  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* private mode: fine */ } }

  /* Remember a language the visitor picks in the switcher. */
  document.addEventListener("click", function (ev) {
    var a = ev.target.closest(".langs a, .foot-langs a, .lang-bar a");
    if (a && LANGS.indexOf(a.getAttribute("hreflang")) >= 0) store(a.getAttribute("hreflang"));
  }, true);

  /* The language bar on "/" (lang.js): closing it means "Arabic is fine", don't ask again. */
  document.addEventListener("click", function (ev) {
    if (!ev.target.closest(".lang-bar-x")) return;
    store("ar");
    root.removeAttribute("data-suggest");
  });

  function frame(id, title, start, short) {
    if (preview) {
      var d = document.createElement("div");
      d.className = "pv-player" + (short ? " is-short" : "");
      d.textContent = root.getAttribute("data-pvmsg") || "";
      return d;
    }
    var f = document.createElement("iframe");
    /* hl = page language: YouTube then prefers that audio track (Shorts with EN/FR audio)
       and that interface language. Long videos on non-Arabic pages open with captions on. */
    var lang = PAGE_LANG;
    var q = "?autoplay=1&rel=0&playsinline=1&enablejsapi=1&origin=" + encodeURIComponent(location.origin) + "&hl=" + lang + (start ? "&start=" + start : "") +
            (!short && lang !== "ar" ? "&cc_load_policy=1&cc_lang_pref=" + lang : "");
    f.src = "https://www.youtube-nocookie.com/embed/" + id + q;
    f.title = title || "YouTube";
    f.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture; fullscreen");
    f.setAttribute("allowfullscreen", "");
    f.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
    f.setAttribute("sandbox", "allow-scripts allow-same-origin allow-presentation allow-popups allow-popups-to-escape-sandbox");
    return f;
  }

  function playInline(box, start) {
    var id = box.getAttribute("data-yt");
    if (!ID.test(id || "")) return false;
    box.replaceChildren(frame(id, box.getAttribute("data-title"), start, false));
    box.classList.add("playing");
    return true;
  }

  var dlg = document.getElementById("player");
  var lastFocus = null;

  function openModal(id, title, short, href) {
    if (!dlg || typeof dlg.showModal !== "function") return false;
    var box = dlg.querySelector(".dlg-frame");
    dlg.classList.toggle("is-short", !!short);
    dlg.querySelector(".dlg-title").textContent = title || "";
    var yt = dlg.querySelector(".dlg-yt");
    if (yt && href) yt.setAttribute("href", href);
    box.replaceChildren(frame(id, title, 0, short));
    lastFocus = document.activeElement;
    dlg.showModal();
    return true;
  }

  if (dlg) {
    dlg.addEventListener("close", function () {
      dlg.querySelector(".dlg-frame").replaceChildren();   /* stops the video */
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    });
    dlg.querySelector(".dlg-x").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (ev) { if (ev.target === dlg) dlg.close(); });
  }

  document.addEventListener("click", function (ev) {
    if (ev.defaultPrevented || ev.button !== 0 || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.altKey) return;
    var seek = ev.target.closest("[data-seek]");
    if (seek) {
      var main = document.getElementById("main-player");
      var s = parseInt(seek.getAttribute("data-seek"), 10) || 0;
      if (main && playInline(main, s)) {
        ev.preventDefault();
        main.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }
    var a = ev.target.closest("[data-yt][data-mode]");
    if (!a) return;
    var id = a.getAttribute("data-yt");
    if (!ID.test(id || "")) return;
    var ok;
    if (a.getAttribute("data-mode") === "inline") {
      ok = playInline(a.closest(".lite"), 0);
    } else {
      ok = openModal(id, a.getAttribute("data-title"), a.hasAttribute("data-short"), a.getAttribute("href"));
    }
    if (ok) ev.preventDefault();
  });

  var at = /[?&]t=(\d{1,5})(?:&|$)/.exec(location.search);
  var first = at && document.getElementById("main-player");
  if (first && playInline(first, parseInt(at[1], 10))) first.scrollIntoView({ block: "center" });
})();
