/* Maarifalogia site search (search page only). The index is in the page itself
   (<script type="application/json" id="search-data">), so nothing is fetched.
   Results are built with textContent only (no innerHTML). */
(function () {
  "use strict";
  var input = document.getElementById("q");
  var list = document.getElementById("results");
  var count = document.getElementById("search-count");
  var dataEl = document.getElementById("search-data");
  if (!input || !list || !dataEl) return;
  var items, msg;
  try {
    items = JSON.parse(dataEl.textContent);
    msg = JSON.parse(document.getElementById("search-msg").textContent);
  } catch (e) { return; }

  var MAP = { "أ": "ا", "إ": "ا", "آ": "ا", "ٱ": "ا", "ى": "ي", "ة": "ه", "ؤ": "و", "ئ": "ي" };
  // Normalize text for matching: lower case, no accents, no Arabic vowel marks or tatweel,
  // one form for alef / ya / ta marbuta. Keeps a map back to positions in the original text.
  function norm(s) {
    var out = "", pos = [];
    for (var i = 0; i < s.length; i++) {
      var c = s.charAt(i);
      var d = c.normalize ? c.normalize("NFD") : c;
      for (var j = 0; j < d.length; j++) {
        var ch = d.charAt(j).toLowerCase();
        if (/[\u0300-\u036f\u064b-\u065f\u0670\u0640]/.test(ch)) continue;
        ch = MAP[ch] || ch;
        out += ch; pos.push(i);
      }
    }
    return { n: out, pos: pos };
  }
  items.forEach(function (it) { it.nt = norm(it.t).n; it.nx = norm(it.x); });

  function snippet(it, word) {
    var at = it.nx.n.indexOf(word);
    var text = it.x;
    if (at < 0) return text.length > 180 ? text.slice(0, 180) + "…" : text;
    var start = it.nx.pos[at], end = it.nx.pos[at + word.length - 1] + 1;
    var a = Math.max(0, start - 80), b = Math.min(text.length, end + 100);
    return { pre: (a > 0 ? "…" : "") + text.slice(a, start), hit: text.slice(start, end), post: text.slice(end, b) + (b < text.length ? "…" : "") };
  }

  function run() {
    var q = input.value.trim();
    while (list.firstChild) list.removeChild(list.firstChild);
    if (!q) { count.textContent = ""; return; }
    var words = norm(q).n.split(/\s+/).filter(Boolean);
    var hits = [];
    items.forEach(function (it) {
      var score = 0;
      for (var i = 0; i < words.length; i++) {
        var w = words[i], inT = it.nt.indexOf(w) >= 0, inX = it.nx.n.indexOf(w) >= 0;
        if (!inT && !inX) return;
        score += inT ? 3 : 1;
      }
      hits.push({ it: it, score: score });
    });
    hits.sort(function (a, b) { return b.score - a.score; });
    count.textContent = hits.length ? msg.count.replace("{n}", hits.length) : msg.none;
    hits.slice(0, 40).forEach(function (h) {
      var li = document.createElement("li");
      var kind = document.createElement("span");
      kind.className = "r-kind"; kind.textContent = h.it.k;
      var a = document.createElement("a");
      a.href = h.it.u; a.textContent = h.it.t;
      var p = document.createElement("p");
      var sn = snippet(h.it, words[0]);
      if (typeof sn === "string") { p.textContent = sn; }
      else {
        p.appendChild(document.createTextNode(sn.pre));
        var m = document.createElement("mark"); m.textContent = sn.hit; p.appendChild(m);
        p.appendChild(document.createTextNode(sn.post));
      }
      li.appendChild(kind); li.appendChild(a); li.appendChild(p);
      list.appendChild(li);
    });
  }

  var timer;
  input.addEventListener("input", function () {
    clearTimeout(timer);
    timer = setTimeout(function () {
      run();
      try {
        var u = new URL(location.href);
        if (input.value.trim()) u.searchParams.set("q", input.value.trim()); else u.searchParams.delete("q");
        history.replaceState(null, "", u.toString());
      } catch (e) {}
    }, 120);
  });
  input.disabled = false;
  try {
    var q0 = new URL(location.href).searchParams.get("q");
    if (q0) { input.value = q0; run(); }
  } catch (e) {}
  input.focus();
})();
