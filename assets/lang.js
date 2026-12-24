/* Maarifalogia: on the Arabic home page "/", offer the visitor's language in a small bar at the top.
   Nobody is moved: Google asks sites not to send people to another language by themselves
   (Abdel, 2026-12-24: do what fits search best practice; before that, "/" forwarded first-time visitors).
   Runs early (not deferred) so the bar is there from the first paint and nothing jumps.
   It only sets <html data-suggest="fr|en|es">: the bar's text is in the page, style.css shows the right one,
   site.js remembers the answer. Nothing is sent anywhere. */
(function () {
  "use strict";
  var root = document.documentElement;
  var KEY = "maarifalogia-lang";
  var choice = null;
  try { choice = localStorage.getItem(KEY); } catch (e) { /* private mode: fine */ }
  /* "ar", "fr", "en", "es" = picked or closed the bar. "auto-.." = left by the old forwarding: not a choice. */
  if (location.pathname !== "/" || (choice && choice.indexOf("auto-") !== 0)) return;

  /* Location = the time zone of the device. Arab countries -> no bar, the page is already theirs (Abdel, 2026-12-21).
     Elsewhere: the browser's language if the site has it, else France, French-speaking and African countries -> French;
     Spanish-speaking countries -> Spanish; everywhere else -> English. */
  var AR = "Casablanca El_Aaiun Algiers Tunis Tripoli Cairo Khartoum Nouakchott Djibouti Mogadishu Riyadh Dubai Kuwait Qatar Bahrain Muscat Aden Baghdad Amman Beirut Damascus Gaza Hebron Comoro".split(" ");
  var ES = "Madrid Canary Ceuta Malabo Mexico_City Cancun Merida Monterrey Matamoros Chihuahua Ojinaga Mazatlan Bahia_Banderas Hermosillo Tijuana Guatemala El_Salvador Tegucigalpa Managua Costa_Rica Panama Havana Santo_Domingo Puerto_Rico Bogota Caracas Guayaquil Galapagos Lima La_Paz Santiago Punta_Arenas Easter Asuncion Montevideo Buenos_Aires Cordoba Salta Jujuy Tucuman Catamarca La_Rioja San_Juan Mendoza San_Luis Rio_Gallegos Ushuaia".split(" ");
  var FR = "Paris Brussels Port-au-Prince Luxembourg Monaco Reunion Mayotte Guadeloupe Martinique Cayenne Miquelon Tahiti Marquesas Gambier Noumea Wallis".split(" ");

  function suggestion() {
    var tz = "", nav = (navigator.language || "").slice(0, 2).toLowerCase();
    try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ""; } catch (e) { /* old browser */ }
    var city = tz.split("/").pop();
    if (nav === "ar" || AR.indexOf(city) >= 0) return "";
    if (nav === "fr" || nav === "en" || nav === "es") return nav;
    if (!tz) return "";
    if (ES.indexOf(city) >= 0) return "es";
    if (FR.indexOf(city) >= 0 || tz.indexOf("Africa/") === 0) return "fr";
    return "en";
  }
  var want = suggestion();
  if (want) root.setAttribute("data-suggest", want);
})();
