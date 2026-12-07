/* Study Spots@Penn: everything interactive lives in this file.
   The study spots themselves live in data/penn.js. */

// ---- Settings you can change ------------------------------------------------
const CONFIG = {
  // Paste a Google Form link here to show "Rate this spot" buttons. Leave "" to hide them.
  reviewFormUrl: "",
  // Where "Suggest a spot" goes. A Google Form link works great here too.
  suggestSpotUrl: "https://github.com/cjshim22/penn-study-spots/issues/new?template=suggest-a-spot.yml",
  defaultCampus: "penn",
};

// ---- Featured lists (shown on Discover). Add your own! ----------------------
// Each list picks spots with a rule, then keeps the best few by score.
const LISTS = [
  { id: "quiet",   title: "Top 5 quiet spots",       emoji: "🤫", colors: ["#011f5b", "#2f5fa8"], max: 5, rule: (s) => s.noise <= 2 },
  { id: "groups",  title: "Best for group projects",  emoji: "👥", colors: ["#7a0000", "#c8102e"], max: 5, rule: (s) => s.group && s.noise >= 2 },
  { id: "pretty",  title: "Most beautiful",          emoji: "✨", colors: ["#011f5b", "#990000"], max: 5, rule: (s) => hasTag(s, /beautiful|views|rooftop|historic|architecture|garden|natural light|modern/i) },
  { id: "gems",    title: "Hidden gems",             emoji: "💎", colors: ["#0a3477", "#5b8fd6"], max: 5, rule: (s) => hasTag(s, /hidden gem|cozy|calm|small|peaceful/i) },
  { id: "late",    title: "Open late tonight",       emoji: "🌙", colors: ["#000e2e", "#011f5b"], max: 5, rule: (s) => { const h = todaysHours(s); return h && h[1] >= 23.5; } },
  { id: "charge",  title: "Charge up",               emoji: "🔌", colors: ["#990000", "#e04848"], max: 5, rule: (s) => s.outlets >= 3 },
  { id: "survey",  title: "The original survey map", emoji: "📋", colors: ["#990000", "#011f5b"], max: 10, rule: (s) => s.survey },
];

// ---- Lookups ----------------------------------------------------------------
const TYPES = {
  "library":        { label: "Library",           icon: "📚", color: "#011f5b" },
  "academic":       { label: "Academic building", icon: "🏛️", color: "#2f5fa8" },
  "student-center": { label: "Student space",     icon: "🛋️", color: "#990000" },
  "cafe":           { label: "Café",              icon: "☕", color: "#c8102e" },
  "outdoor":        { label: "Outdoors",          icon: "🌳", color: "#4b7f52" },
};
const NOISE = ["", "Silent", "Quiet", "Soft chatter", "Lively", "Loud"];
const OUTLETS = ["", "Few outlets", "Some outlets", "Plenty of outlets"];
const DAYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];
const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

// ---- Which campus to show ---------------------------------------------------
const campusIds = Object.keys(window.CAMPUSES || {});
const urlCampus = new URLSearchParams(location.search).get("campus");
const campus = window.CAMPUSES[urlCampus] || window.CAMPUSES[CONFIG.defaultCampus] || window.CAMPUSES[campusIds[0]];
const spots = campus?.spots || [];
const TZ = campus?.timezone || "America/New_York";

function loadSaved() {
  try { return JSON.parse(localStorage.getItem(`ssp-favorites-${campus?.id}`) || "[]"); } catch (_) { return []; }
}
// ---- State ------------------------------------------------------------------
const state = {
  view: "discover",
  query: "",
  filters: new Set(),
  type: "all",
  sort: "score",
  list: null,            // a featured list id when one is open
  userLoc: null,
  favorites: new Set(loadSaved()),
  selected: null,
};
const markers = {};

// ---- Helpers ----------------------------------------------------------------
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);
const escapeHtml = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const score = (s) => (s.rating == null ? null : Math.round(s.rating * 20) / 10); // 1–5 stars → score out of 10
// Ranking order: rated spots by score, then unrated spots by how many survey students named them, then A–Z
const byRank = (a, b) => (score(b) ?? -1) - (score(a) ?? -1) || (b.favorites?.named || 0) - (a.favorites?.named || 0) || a.name.localeCompare(b.name);
const hasTag = (s, re) => (s.tags || []).some((t) => re.test(t));
const isDesktop = () => window.matchMedia("(min-width: 1024px)").matches;

function localNow(now = new Date()) {
  return new Date(now.toLocaleString("en-US", { timeZone: TZ }));
}
function todaysHours(spot) {
  return spot.hours?.[DAYS[localNow().getDay()]] || null;
}
function fmtHour(h) {
  if (h === 24 || h === 0) return "midnight";
  const hr = ((h % 24) + 24) % 24;
  const whole = Math.floor(hr);
  const mins = Math.round((hr - whole) * 60);
  const suffix = whole < 12 ? "am" : "pm";
  const twelve = whole % 12 === 0 ? 12 : whole % 12;
  return mins ? `${twelve}:${String(mins).padStart(2, "0")}${suffix}` : `${twelve}${suffix}`;
}
function fmtRange(r) {
  if (!r) return "Closed";
  if (r[0] === 0 && r[1] >= 24) return "Open 24 hours";
  return `${fmtHour(r[0])} – ${fmtHour(r[1])}`;
}

// Is a spot open right now (in the campus's time zone)? Handles late nights past midnight.
function openStatus(spot) {
  const local = localNow();
  const day = local.getDay();
  const t = local.getHours() + local.getMinutes() / 60;
  const today = spot.hours?.[DAYS[day]];
  const yesterday = spot.hours?.[DAYS[(day + 6) % 7]];
  if (yesterday && yesterday[1] > 24 && t < yesterday[1] - 24) return { open: true, text: `Open until ${fmtHour(yesterday[1])}` };
  if (today && t >= today[0] && t < today[1]) {
    if (today[0] === 0 && today[1] >= 24) return { open: true, text: "Open 24 hours" };
    const left = today[1] - t;
    return { open: true, soon: left <= 1, text: left <= 1 ? `Closes soon · ${fmtHour(today[1])}` : `Open until ${fmtHour(today[1])}` };
  }
  if (today && t < today[0]) return { open: false, text: `Opens ${fmtHour(today[0])}` };
  for (let i = 1; i <= 7; i++) {
    const next = spot.hours?.[DAYS[(day + i) % 7]];
    if (next) return { open: false, text: `Opens ${i === 1 ? "tomorrow" : DAY_NAMES[(day + i) % 7].slice(0, 3)} ${fmtHour(next[0])}` };
  }
  return { open: false, text: "Closed" };
}
function statusHtml(spot) {
  const st = openStatus(spot);
  return `<span class="status ${st.open ? (st.soon ? "soon" : "open") : "closed"}">${st.text}</span>`;
}
function scoreBubble(spot, big = false) {
  const v = score(spot);
  if (v == null) return `<span class="score new ${big ? "big" : ""}" title="Not rated yet">New</span>`;
  const tier = v >= 7.5 ? "hi" : v >= 5.5 ? "mid" : "lo";
  return `<span class="score ${tier} ${big ? "big" : ""}" title="Score ${v.toFixed(1)} out of 10">${v.toFixed(1)}</span>`;
}
function surveyLine(spot) {
  const f = spot.favorites, n = campus.survey?.responses;
  if (!f || !n) return "";
  return `<p class="survey-line">📋 In the ${escapeHtml(campus.survey.when)} survey, <b>${f.named} of ${n}</b> students named this one of their favorite study spots${f.first ? `, and <b>${f.first}</b> picked it as #1` : ""}.</p>`;
}
function noiseMeter(n) {
  let bars = "";
  for (let i = 1; i <= 5; i++) bars += `<i class="${i <= n ? "on" : ""}"></i>`;
  return `<span class="noise"><span class="bars n${n}">${bars}</span>${NOISE[n]}</span>`;
}
function distanceKm(a, b) {
  const R = 6371, toRad = (d) => (d * Math.PI) / 180;
  const dLat = toRad(b[0] - a[0]), dLng = toRad(b[1] - a[1]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a[0])) * Math.cos(toRad(b[0])) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
function walkMins(spot) {
  if (!state.userLoc) return null;
  return Math.max(1, Math.round((distanceKm(state.userLoc, [spot.lat, spot.lng]) / 5) * 60));
}
function listSpots(list) {
  return spots.filter(list.rule).sort(byRank).slice(0, list.max);
}

// ---- Filtering & sorting ------------------------------------------------------
function matches(spot) {
  const f = state.filters;
  if (f.has("open") && !openStatus(spot).open) return false;
  if (f.has("quiet") && spot.noise > 2) return false;
  if (f.has("group") && !spot.group) return false;
  if (f.has("outlets") && spot.outlets < 3) return false;
  if (f.has("food") && !spot.food) return false;
  if (f.has("bookable") && !spot.bookable) return false;
  if (state.type !== "all" && spot.type !== state.type) return false;
  if (state.query) {
    const hay = [spot.name, spot.building, spot.about, ...(spot.tags || []), TYPES[spot.type]?.label, NOISE[spot.noise]].join(" ").toLowerCase();
    if (!state.query.toLowerCase().split(/\s+/).every((w) => hay.includes(w))) return false;
  }
  return true;
}
function sortSpots(arr) {
  arr = [...arr];
  if (state.sort === "score") arr.sort(byRank);
  if (state.sort === "quiet") arr.sort((a, b) => a.noise - b.noise || byRank(a, b));
  if (state.sort === "name") arr.sort((a, b) => a.name.localeCompare(b.name));
  if (state.sort === "near" && state.userLoc) arr.sort((a, b) => walkMins(a) - walkMins(b));
  return arr;
}
function currentSpots() {
  const base = state.list ? listSpots(LISTS.find((l) => l.id === state.list)) : spots;
  return sortSpots(base.filter(matches));
}

// ---- Rendering ----------------------------------------------------------------
function rowHtml(spot, rank) {
  const t = TYPES[spot.type] || TYPES.library;
  const fav = state.favorites.has(spot.id);
  const walk = walkMins(spot);
  return `
  <li class="row ${state.selected === spot.id ? "selected" : ""}" data-id="${spot.id}" tabindex="0">
    <div class="row-main">
      <h3>${rank ? `<span class="rank">${rank}.</span> ` : ""}${escapeHtml(spot.name)}</h3>
      <div class="row-sub">${t.icon} ${t.label} · ${NOISE[spot.noise]}${spot.group ? " · Groups" : ""}${spot.survey ? ' · <span class="badge badge-survey">Survey</span>' : ""}</div>
      <div class="row-sub">${statusHtml(spot)}${walk ? ` · 🚶 ${walk} min` : ""}</div>
    </div>
    <div class="row-side">
      ${scoreBubble(spot)}
      <button class="save ${fav ? "on" : ""}" data-fav="${spot.id}" type="button" aria-label="${fav ? "Remove from saved" : "Save"}">${fav ? "🔖" : "＋"}</button>
    </div>
  </li>`;
}

function renderDiscover() {
  const hour = localNow().getHours();
  $("#greeting").textContent = hour < 5 ? "Late night? Here's what's still open." : hour < 12 ? "Good morning. Where are you studying today?" : hour < 18 ? "Good afternoon. Where are you studying today?" : "Good evening. Where are you studying tonight?";
  $("#featured").innerHTML = LISTS.map((l) => {
    const items = listSpots(l);
    if (!items.length) return "";
    const saved = items.filter((s) => state.favorites.has(s.id)).length;
    return `<button class="feature" type="button" data-list="${l.id}" style="--a:${l.colors[0]};--b:${l.colors[1]}">
      <span class="feature-emoji">${l.emoji}</span>
      <span class="feature-title">${escapeHtml(l.title)}</span>
      <span class="feature-sub">${items.length} spots · you've saved ${saved}</span>
    </button>`;
  }).join("");

  const open = spots.filter((s) => openStatus(s).open).sort(byRank);
  $("#openCount").textContent = `${open.length} of ${spots.length}`;
  $("#openNow").innerHTML = open.length
    ? open.slice(0, 5).map((s, i) => rowHtml(s, i + 1)).join("") + (open.length > 5 ? `<li class="more"><button class="see-all" type="button" data-quick="open">See all ${open.length} open spots →</button></li>` : "")
    : `<li class="empty">Everything's closed right now. 😴 College Green and Rodin are always an option.</li>`;

  const rated = spots.filter((s) => s.favorites).sort((a, b) => b.favorites.named - a.favorites.named || byRank(a, b));
  const n = campus.survey?.responses || 1;
  $("#surveyBox").innerHTML = rated.length ? `
    <p class="muted small">${n} Penn students answered the ${escapeHtml(campus.survey?.when || "")} survey. Bars show how many named each spot as a favorite; the number is its average rating.</p>
    ${rated.map((s) => `
      <button class="bar-row" type="button" data-open="${s.id}">
        <span class="bar-name">${escapeHtml(s.name)}</span>
        <span class="bar-track"><span class="bar-fill" style="width:${(s.favorites.named / n) * 100}%"></span></span>
        <span class="bar-count">${s.favorites.named}/${n}</span>
        ${scoreBubble(s)}
      </button>`).join("")}` : "";

  const quotes = spots.flatMap((s) => (s.quotes || []).map((q) => ({ s, q })));
  $("#voices").innerHTML = quotes.map(({ s, q }) => `
    <article class="voice" data-id="${s.id}">
      <div class="avatar">${escapeHtml(q.by.replace(/[^A-Za-z]/g, "").slice(0, 2).toUpperCase())}</div>
      <div class="voice-body">
        <p><b>${escapeHtml(q.by)}</b> rated <b>${escapeHtml(s.name)}</b></p>
        <blockquote>“${escapeHtml(q.text)}”</blockquote>
        <span class="muted small">${escapeHtml(s.building)}</span>
      </div>
      ${scoreBubble(s)}
    </article>`).join("") + `
    <article class="voice cta">
      <div class="avatar">✍️</div>
      <div class="voice-body"><p><b>Your review could be here.</b></p><p class="muted small">Know a spot we're missing, or have a take on one we've got?</p></div>
      <a class="btn btn-primary btn-sm" href="${escapeHtml(CONFIG.suggestSpotUrl)}" target="_blank" rel="noopener">Share it</a>
    </article>`;
}

function renderRankings() {
  const list = state.list ? LISTS.find((l) => l.id === state.list) : null;
  $("#rankTitle").textContent = list ? `${list.emoji} ${list.title}` : "Rankings";
  $("#rankSub").textContent = list ? "A featured list, ranked by score." : "Every study spot, scored out of 10.";
  $("#listBack").hidden = !list;
  const items = currentSpots();
  $("#resultCount").textContent = `${items.length} spot${items.length === 1 ? "" : "s"}`;
  $("#rankList").innerHTML = items.length
    ? items.map((s, i) => rowHtml(s, i + 1)).join("")
    : `<li class="empty"><div class="empty-emoji">🔍</div><b>No spots match.</b><br>Try removing a filter, or <a href="${escapeHtml(CONFIG.suggestSpotUrl)}" target="_blank" rel="noopener">suggest a spot</a> we're missing.<br><button class="btn btn-ghost btn-sm" type="button" id="clearBtn">Clear filters</button></li>`;
  $$(".chip").forEach((c) => c.classList.toggle("active", state.filters.has(c.dataset.filter)));
}

function renderSaved() {
  const items = sortSpots(spots.filter((s) => state.favorites.has(s.id)));
  $("#savedList").innerHTML = items.length
    ? items.map((s, i) => rowHtml(s, i + 1)).join("")
    : `<li class="empty"><div class="empty-emoji">🔖</div><b>Nothing saved yet.</b><br>Tap ＋ on any spot to save it here.</li>`;
}

function renderMap() {
  // On Rankings the map follows the filters; on Saved it shows saved spots; otherwise everything.
  let visible = spots;
  if (state.view === "rankings") visible = currentSpots();
  if (state.view === "saved" && state.favorites.size) visible = spots.filter((s) => state.favorites.has(s.id));
  const ids = new Set(visible.map((s) => s.id));
  for (const s of spots) {
    const m = markers[s.id];
    if (ids.has(s.id) && !map.hasLayer(m)) m.addTo(map);
    if (!ids.has(s.id) && map.hasLayer(m)) m.remove();
    m.getElement()?.classList.toggle("selected", state.selected === s.id);
  }
}

function render() {
  $("#app").dataset.view = state.view;
  $$("[data-go]").forEach((b) => b.classList.toggle("active", b.dataset.go === state.view));
  renderDiscover();
  renderRankings();
  renderSaved();
  renderMap();
}

function go(view) {
  if (view === "map" && isDesktop()) view = "rankings";
  state.view = view;
  render();
  $("#main").scrollTop = 0;
  window.scrollTo({ top: 0 });
  setTimeout(refreshMap, 60);
}

// ---- Spot details drawer ----------------------------------------------------------
function hoursTable(spot) {
  const today = localNow().getDay();
  return `<table class="hours">${[1, 2, 3, 4, 5, 6, 0].map((d) => `<tr class="${d === today ? "today" : ""}"><td>${DAY_NAMES[d]}</td><td>${fmtRange(spot.hours?.[DAYS[d]])}</td></tr>`).join("")}</table>`;
}
function openDrawer(id, { pan = true } = {}) {
  const spot = spots.find((s) => s.id === id);
  if (!spot) return;
  state.selected = id;
  const t = TYPES[spot.type] || TYPES.library;
  const fav = state.favorites.has(spot.id);
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${spot.lat},${spot.lng}&travelmode=walking`;
  const inLists = LISTS.filter((l) => listSpots(l).some((s) => s.id === spot.id));
  $("#drawerBody").innerHTML = `
    <div class="drawer-hero" style="--c:${t.color}">
      ${spot.photo ? `<img src="${escapeHtml(spot.photo)}" alt="${escapeHtml(spot.name)}" />` : `<div class="hero-icon">${t.icon}</div>`}
    </div>
    <div class="drawer-content">
      <div class="drawer-title">
        <div>
          <div class="eyebrow">${t.label}${spot.survey ? ' · <span class="badge badge-survey">Survey</span>' : ""}</div>
          <h2>${escapeHtml(spot.name)}</h2>
          <p class="muted">${escapeHtml(spot.building)}</p>
        </div>
        <div class="score-wrap">${scoreBubble(spot, true)}<small>${spot.votes ? `${spot.votes} survey ratings` : spot.votes === null ? "from the original map" : "not rated yet"}</small></div>
      </div>
      <div class="drawer-status">${statusHtml(spot)}</div>
      <div class="drawer-actions">
        <a class="btn btn-primary" href="${directions}" target="_blank" rel="noopener">🧭 Directions</a>
        <button class="btn btn-ghost" type="button" data-fav="${spot.id}">${fav ? "🔖 Saved" : "＋ Save"}</button>
        <button class="btn btn-ghost" type="button" id="shareBtn">🔗 Share</button>
      </div>
      <div class="facts">
        <div><span>Noise</span>${noiseMeter(spot.noise)}</div>
        <div><span>Groups</span>${spot.group ? "👥 Good for groups" : "🧍 Better solo"}</div>
        <div><span>Power</span>🔌 ${OUTLETS[spot.outlets]}</div>
        <div><span>Food</span>${spot.food ? "☕ Food or coffee nearby" : "🥪 Bring snacks"}</div>
        <div><span>Rooms</span>${spot.bookable ? "📅 Rooms you can book" : "First come, first served"}</div>
        <div><span>Hours today</span>${fmtRange(todaysHours(spot))}</div>
      </div>
      ${surveyLine(spot)}
      <p>${escapeHtml(spot.about)}</p>
      ${(spot.quotes || []).map((q) => `<blockquote class="quote">“${escapeHtml(q.text)}”<cite>${escapeHtml(q.by)}</cite></blockquote>`).join("")}
      ${spot.tags?.length ? `<div class="tags">${spot.tags.map((x) => `<span class="tag">${escapeHtml(x)}</span>`).join("")}</div>` : ""}
      ${spot.tips?.length ? `<h4>Insider tips</h4><ul class="tips">${spot.tips.map((x) => `<li>${escapeHtml(x)}</li>`).join("")}</ul>` : ""}
      ${inLists.length ? `<h4>On these lists</h4><div class="tags">${inLists.map((l) => `<button class="tag tag-link" type="button" data-list="${l.id}">${l.emoji} ${escapeHtml(l.title)}</button>`).join("")}</div>` : ""}
      <h4>Typical hours</h4>
      ${hoursTable(spot)}
      <p class="muted small">Hours change during breaks and finals.${spot.link ? ` Check the <a href="${escapeHtml(spot.link)}" target="_blank" rel="noopener">official site</a> before you go.` : ""}</p>
      ${CONFIG.reviewFormUrl ? `<a class="btn btn-ghost" href="${escapeHtml(CONFIG.reviewFormUrl)}" target="_blank" rel="noopener">✍️ Rate this spot</a>` : ""}
    </div>`;
  $("#drawer").classList.add("open");
  $("#drawer").setAttribute("aria-hidden", "false");
  $("#drawer").scrollTop = 0;
  $("#scrim").classList.add("show");
  history.replaceState(null, "", `#${id}`);
  if (pan) focusMap([spot.lat, spot.lng]);
  $("#shareBtn").onclick = async () => {
    try {
      if (navigator.share) await navigator.share({ title: spot.name, url: location.href });
      else { await navigator.clipboard.writeText(location.href); $("#shareBtn").textContent = "✓ Link copied"; }
    } catch (_) { /* cancelled */ }
  };
  renderMap();
  $$(".row").forEach((r) => r.classList.toggle("selected", r.dataset.id === id));
}
function hideDrawer() {
  state.selected = null;
  $("#drawer").classList.remove("open");
  $("#drawer").setAttribute("aria-hidden", "true");
  $("#scrim").classList.remove("show");
  history.replaceState(null, "", location.pathname + location.search);
}
function closeDrawer() {
  hideDrawer();
  render();
}
function toggleFavorite(id) {
  state.favorites.has(id) ? state.favorites.delete(id) : state.favorites.add(id);
  try { localStorage.setItem(`ssp-favorites-${campus.id}`, JSON.stringify([...state.favorites])); } catch (_) { /* private mode */ }
  render();
  if (state.selected === id) openDrawer(id, { pan: false });
}
function openList(id) {
  state.list = id;
  state.filters.clear();
  state.query = "";
  $$(".search-input").forEach((i) => (i.value = ""));
  hideDrawer();
  go("rankings");
}
function clearFilters() {
  state.filters.clear();
  state.query = "";
  state.type = "all";
  state.list = null;
  $$(".search-input").forEach((i) => (i.value = ""));
  $("#typeSelect").value = "all";
  render();
}
function useLocation(then) {
  if (state.userLoc) return then();
  if (!navigator.geolocation) return toast("Your browser can't share your location.");
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      state.userLoc = [pos.coords.latitude, pos.coords.longitude];
      L.circleMarker(state.userLoc, { radius: 8, color: "#fff", weight: 3, fillColor: "#1a73e8", fillOpacity: 1 }).addTo(map).bindTooltip("You are here");
      then();
    },
    () => { toast("Location is blocked, so we can't sort by distance."); then(); },
  );
}
function toast(msg) {
  const n = document.createElement("div");
  n.className = "toast";
  n.textContent = msg;
  document.body.appendChild(n);
  setTimeout(() => n.remove(), 3500);
}

// ---- Map -----------------------------------------------------------------------
const map = L.map("map", { zoomControl: false }).setView(campus.center, campus.zoom || 16);
L.control.zoom({ position: "topright" }).addTo(map);
if (window.NO_TILES) {
  document.body.classList.add("no-tiles");
  $(".map-pane").insertAdjacentHTML("beforeend", `<div class="map-note">Preview mode: the street map loads on the live website. Pins are in their real locations.</div>`);
} else L.tileLayer("https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png", {
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
  subdomains: "abcd",
  maxZoom: 20,
}).addTo(map);
for (const s of spots) {
  const t = TYPES[s.type] || TYPES.library;
  const icon = L.divIcon({
    className: "pin-wrap",
    html: `<div class="pin" style="--c:${t.color}"><span>${score(s) == null ? t.icon : score(s).toFixed(1)}</span></div>`,
    iconSize: [44, 30],
    iconAnchor: [22, 36],
  });
  const m = L.marker([s.lat, s.lng], { icon, title: s.name, riseOnHover: true });
  // A building name label sits under every pin, so people can see what's where
  m.bindTooltip(escapeHtml(s.short || s.name), { permanent: true, direction: "bottom", offset: [0, 2], className: "pin-label" });
  m.on("click", () => openDrawer(s.id));
  markers[s.id] = m;
}
// Labels appear once you zoom in far enough for them not to pile up
const LABEL_ZOOM = 16;
map.on("zoomend", () => map.getContainer().classList.toggle("show-labels", map.getZoom() >= LABEL_ZOOM));
map.getContainer().classList.toggle("show-labels", map.getZoom() >= LABEL_ZOOM);

// The map can be hidden (phone tabs), so only move it while it's visible, and catch up when it's shown.
const mapVisible = () => map.getContainer().clientWidth > 0;
let mapFitted = false;
let pendingFocus = null;
function refreshMap() {
  if (!mapVisible()) return;
  map.invalidateSize();
  if (!mapFitted && spots.length) {
    map.fitBounds(L.latLngBounds(spots.map((s) => [s.lat, s.lng])).pad(0.05), { animate: false });
    if (map.getZoom() < LABEL_ZOOM) map.setView(campus.center, LABEL_ZOOM, { animate: false }); // close enough to read building names
    mapFitted = true;
  }
  if (pendingFocus) { map.setView(pendingFocus, Math.max(map.getZoom(), 17)); pendingFocus = null; }
}
function focusMap(latlng) {
  if (!mapVisible()) { pendingFocus = latlng; return; }
  const zoom = Math.max(map.getZoom(), 17);
  // On desktop the details panel covers the right side of the map, so aim a bit to the right of the spot.
  const shift = isDesktop() ? Math.min(220, map.getSize().x / 4) : 0;
  const target = map.unproject(map.project(latlng, zoom).add([shift, 0]), zoom);
  map.flyTo(target, zoom, { duration: 0.6 });
}
refreshMap();
$("#legend").innerHTML = Object.values(TYPES).map((t) => `<span><i style="background:${t.color}"></i>${t.label}</span>`).join("");

// ---- Pick for me -------------------------------------------------------------------
function pickMatches(form) {
  const who = form.who.value, noise = form.noise.value;
  return spots.map((s) => {
    let pts = (s.rating ?? 3.5) * 2;
    if (who === "group") pts += s.group ? 4 : -6; else pts += s.group ? 0 : 1;
    if (noise === "silent") pts += (3 - s.noise) * 2.5;
    if (noise === "some") pts += 3 - Math.abs(3 - s.noise) * 1.5;
    if (noise === "lively") pts += (s.noise - 3) * 2;
    if (form.outlets.checked) pts += (s.outlets - 2) * 2.5;
    if (form.food.checked) pts += s.food ? 3 : -2;
    if (form.pretty.checked && hasTag(s, /beautiful|views|rooftop|historic|architecture|garden|natural light/i)) pts += 5;
    if (!openStatus(s).open) pts -= 20;
    return { s, pts };
  }).sort((a, b) => b.pts - a.pts).slice(0, 3);
}

// ---- Wiring it all up ------------------------------------------------------------------
document.addEventListener("click", (e) => {
  if (e.target.closest("dialog")) {
    const pick = e.target.closest("[data-pick]");
    if (pick) { $("#pickModal").close(); openDrawer(pick.dataset.pick); }
    return;
  }
  const goBtn = e.target.closest("[data-go]");
  if (goBtn) {
    e.preventDefault();
    if (goBtn.dataset.go === "rankings") state.list = null;
    hideDrawer();
    return go(goBtn.dataset.go);
  }
  const favBtn = e.target.closest("[data-fav]");
  if (favBtn) { e.stopPropagation(); return toggleFavorite(favBtn.dataset.fav); }
  const listBtn = e.target.closest("[data-list]");
  if (listBtn) return openList(listBtn.dataset.list);
  const quick = e.target.closest("[data-quick]");
  if (quick) {
    const q = quick.dataset.quick;
    state.list = null;
    state.filters.clear();
    if (q === "near") { state.sort = "near"; $("#sortSelect").value = "near"; return useLocation(() => go("rankings")); }
    state.filters.add(q);
    return go("rankings");
  }
  if (e.target.closest("#clearBtn")) return clearFilters();
  const row = e.target.closest(".row, .voice[data-id]");
  if (row && !e.target.closest("a")) return openDrawer(row.dataset.id);
  const bar = e.target.closest("[data-open]");
  if (bar) return openDrawer(bar.dataset.open);
  if (e.target.closest(".pick-open")) { $("#pickResults").innerHTML = ""; return $("#pickModal").showModal(); }
  if (e.target.closest(".about-open")) return $("#aboutModal").showModal();
});
document.addEventListener("keydown", (e) => {
  const row = e.target.closest?.(".row");
  if (row && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openDrawer(row.dataset.id); }
  if (e.key === "Escape" && state.selected) closeDrawer();
});
$$(".search-input").forEach((input) => input.addEventListener("input", (e) => {
  state.query = e.target.value.trim();
  $$(".search-input").forEach((i) => { if (i !== e.target) i.value = e.target.value; });
  if (state.view !== "rankings") { state.list = null; go("rankings"); $(".view-rankings .search-input").focus(); }
  else render();
}));
$("#chips").addEventListener("click", (e) => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  const f = chip.dataset.filter;
  state.filters.has(f) ? state.filters.delete(f) : state.filters.add(f);
  render();
});
$("#typeSelect").addEventListener("change", (e) => { state.type = e.target.value; render(); });
$("#sortSelect").addEventListener("change", (e) => {
  state.sort = e.target.value;
  if (state.sort === "near") useLocation(render); else render();
});
$("#listBack").addEventListener("click", () => { state.list = null; render(); });
$("#drawerClose").addEventListener("click", closeDrawer);
$("#scrim").addEventListener("click", closeDrawer);
$("#pickGo").addEventListener("click", () => {
  $("#pickResults").innerHTML = `<h3>Your matches</h3>` + pickMatches($("#pickForm")).map(({ s }, i) => `
    <button class="match" type="button" data-pick="${s.id}">
      <span class="match-rank">${i + 1}</span>
      <span class="match-body"><b>${escapeHtml(s.name)}</b><small>${NOISE[s.noise]} · ${openStatus(s).text}</small></span>
      ${scoreBubble(s)}
    </button>`).join("");
});
for (const id of ["#suggestBtn", "#suggestBtnMobile"]) {
  if (CONFIG.suggestSpotUrl) $(id).href = CONFIG.suggestSpotUrl; else $(id).hidden = true;
}
if (CONFIG.reviewFormUrl) $("#reviewCta").innerHTML = `<a class="btn btn-primary" href="${escapeHtml(CONFIG.reviewFormUrl)}" target="_blank" rel="noopener">✍️ Rate a study spot</a>`;
window.addEventListener("resize", refreshMap);

// ---- Start -------------------------------------------------------------------------
document.title = `Study Spots@${campus.short}: find your perfect place to study`;
$$(".brand-text").forEach((b) => (b.innerHTML = `Study Spots<span class="at">@</span>${escapeHtml(campus.short)}`));
render();
if (location.hash.length > 1) openDrawer(decodeURIComponent(location.hash.slice(1)));
setInterval(() => { if (!state.selected) render(); }, 60 * 1000); // keep "Open now" fresh
