/* Maarifalogia: first visit to the home page "/" -> open the visitor's language.
   Runs early (not deferred) and only on the Arabic home page, so the switch happens before the page shows.
   Location = the time zone of the visitor's device: no IP lookup, and the zone is not sent anywhere. */
(function () {
  "use strict";
  var root = document.documentElement;
  var preview = root.hasAttribute("data-preview");
  var KEY = "maarifalogia-lang";
  function store(v) { try { localStorage.setItem(KEY, v); } catch (e) { /* private mode: fine */ } }
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }

  /* ---- Language from the visitor's location (time zone of their device; nothing is sent anywhere).
     Abdel, 2026-12-21: Arab countries -> Arabic; France, French-speaking and African countries -> French;
     Spanish-speaking countries -> Spanish; everywhere else -> English. Only on the first visit to the
     home page "/", never for search-engine robots, and never again once the visitor picks a language. */
  var AR = "Casablanca El_Aaiun Algiers Tunis Tripoli Cairo Khartoum Nouakchott Djibouti Mogadishu Riyadh Dubai Kuwait Qatar Bahrain Muscat Aden Baghdad Amman Beirut Damascus Gaza Hebron Comoro".split(" ");
  var ES = "Madrid Canary Ceuta Malabo Mexico_City Cancun Merida Monterrey Matamoros Chihuahua Ojinaga Mazatlan Bahia_Banderas Hermosillo Tijuana Guatemala El_Salvador Tegucigalpa Managua Costa_Rica Panama Havana Santo_Domingo Puerto_Rico Bogota Caracas Guayaquil Galapagos Lima La_Paz Santiago Punta_Arenas Easter Asuncion Montevideo Buenos_Aires Cordoba Salta Jujuy Tucuman Catamarca La_Rioja San_Juan Mendoza San_Luis Rio_Gallegos Ushuaia".split(" ");
  var FR = "Paris Brussels Port-au-Prince Luxembourg Monaco Reunion Mayotte Guadeloupe Martinique Cayenne Miquelon Tahiti Marquesas Gambier Noumea Wallis".split(" ");

  function langFromZone() {
    var tz = "";
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { return null; }
    if (!tz) return null;
    var city = tz.split("/").pop();
    if (AR.indexOf(city) >= 0) return "ar";
    if (ES.indexOf(city) >= 0) return "es";
    if (FR.indexOf(city) >= 0) return "fr";
    if (tz.indexOf("Africa/") === 0) return "fr";   /* other African countries */
    return "en";
  }

  function autoLanguage() {
    if (preview || stored()) return;
    if (location.pathname !== "/" ) return;
    if (/bot|crawl|spider|slurp|lighthouse|headless|google-inspectiontool|googleother|bingpreview/i.test(navigator.userAgent) || navigator.webdriver) return;
    var want = langFromZone();
    if (!want || want === "ar") { store("auto-ar"); return; }
    store("auto-" + want);
    /* This page is left at once: tell our own visit counter where the visit came from (site name only), so it isn't lost. */
    root.setAttribute("data-leaving", "1");
    try {
      var m = document.querySelector('meta[name="pulse"]'), q = new URLSearchParams(location.search), a = crypto.getRandomValues(new Uint8Array(10)), id = "";
      for (var i = 0; i < a.length; i++) id += ("0" + a[i].toString(16)).slice(-2);
      if (m && !/(?:^|; )pulse_off=1/.test(document.cookie)) navigator.sendBeacon(m.content, JSON.stringify({ t: "l", i: id, u: "/", r: document.referrer ? new URL(document.referrer).origin : "", us: q.get("utm_source") || undefined, um: q.get("utm_medium") || undefined, uc: q.get("utm_campaign") || undefined, l: navigator.language, w: screen.width, h: screen.height }));
    } catch (e) { /* counting never blocks the page */ }
    location.replace("/" + want + "/" + location.hash);
  }
  autoLanguage();

})();
