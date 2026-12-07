/*
  LIVE RATINGS FROM A GOOGLE FORM
  ================================
  Students fill out a Google Form. Its answers go into a Google Sheet, which is
  "published to the web" as a CSV file. This file downloads that CSV when the page
  opens and folds the new answers into each spot's score, noise level and quotes.

  Setup steps are in FORM-SETUP.md. The only thing to change in code is
  CONFIG.responsesCsvUrl at the top of app.js.

  Columns are found by their question wording, so the exact order doesn't matter.
*/
const REVIEW_COLUMNS = {
  spot:    /which (study )?spot/i,
  rating:  /overall|rate (it|this)/i,
  noise:   /loud|noise/i,
  group:   /group/i,
  outlets: /outlet/i,
  quote:   /one sentence|why do you/i,
  ok:      /show your (quote|answer)|ok to show|may we show/i,
  initials:/initials/i,
};

// A small CSV reader that understands quoted fields, commas and line breaks inside quotes.
function parseCsv(text) {
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ",") { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); rows.push(row); row = []; field = "";
    } else field += c;
  }
  if (field !== "" || row.length) { row.push(field); rows.push(row); }
  return rows.filter((r) => r.some((x) => x.trim() !== ""));
}

const median = (xs) => {
  const a = [...xs].sort((x, y) => x - y), m = Math.floor(a.length / 2);
  return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2;
};
const firstNumber = (v) => { const m = String(v).match(/\d+(\.\d+)?/); return m ? Number(m[0]) : NaN; };

function formatInitials(raw) {
  const letters = String(raw || "").replace(/[^A-Za-z]/g, "").toUpperCase().slice(0, 3);
  return letters ? letters.split("").join(".") + "." : "A Penn student";
}

// Folds form answers into the spots. Returns how many answers were used.
function applyReviews(rows, spots) {
  if (rows.length < 2) return 0;
  const header = rows[0];
  const col = {};
  for (const [key, re] of Object.entries(REVIEW_COLUMNS)) {
    // "initials" also matches the "show your quote with your initials" question, so prefer the shorter one
    const matches = header.map((h, i) => [h, i]).filter(([h]) => re.test(h));
    if (key === "initials") matches.sort((a, b) => a[0].length - b[0].length);
    if (matches.length) col[key] = matches[0][1];
  }
  if (col.spot == null || col.rating == null) return 0;

  const norm = (s) => String(s).toLowerCase().replace(/[^a-z0-9]/g, "");
  const byName = new Map();
  for (const s of spots) for (const n of [s.name, s.short, s.id]) if (n) byName.set(norm(n), s);

  const answers = new Map(); // spot id -> list of answers
  let used = 0;
  for (const r of rows.slice(1)) {
    const spot = byName.get(norm(r[col.spot] || ""));
    const rating = firstNumber(r[col.rating]);
    if (!spot || !(rating >= 1 && rating <= 5)) continue;
    if (!answers.has(spot.id)) answers.set(spot.id, []);
    answers.get(spot.id).push(r);
    used++;
  }

  for (const s of spots) {
    const list = answers.get(s.id);
    if (!list) continue;
    const ratings = list.map((r) => firstNumber(r[col.rating]));
    const baseVotes = s.votes || 0;
    const baseSum = s.rating != null && baseVotes ? s.rating * baseVotes : 0;
    const newVotes = baseVotes + ratings.length;
    s.rating = Math.round(((baseSum + ratings.reduce((a, b) => a + b, 0)) / newVotes) * 100) / 100;
    s.votes = newVotes;
    s.liveVotes = ratings.length;

    // With 3 or more answers, students' answers replace the starter details
    if (list.length >= 3) {
      if (col.noise != null) {
        const n = list.map((r) => firstNumber(r[col.noise])).filter((x) => x >= 1 && x <= 5);
        if (n.length >= 3) s.noise = Math.round(median(n));
      }
      if (col.group != null) {
        const yes = list.filter((r) => /^y/i.test(String(r[col.group]).trim())).length;
        s.group = yes * 2 >= list.length;
      }
      if (col.outlets != null) {
        const level = (v) => (/plenty|easy|lots/i.test(v) ? 3 : /some|ok/i.test(v) ? 2 : /few|hard|none/i.test(v) ? 1 : NaN);
        const o = list.map((r) => level(r[col.outlets])).filter((x) => x > 0);
        if (o.length >= 3) s.outlets = Math.round(median(o));
      }
    }

    // Newest quotes first, only when the student said yes to showing it
    if (col.quote != null) {
      const quotes = list
        .filter((r) => (r[col.quote] || "").trim() && (col.ok == null || /^y/i.test(String(r[col.ok]).trim())))
        .reverse()
        .slice(0, 3)
        .map((r) => ({ text: r[col.quote].trim().slice(0, 280), by: formatInitials(col.initials != null ? r[col.initials] : "") }));
      s.quotes = [...quotes, ...(s.quotes || [])].slice(0, 4);
    }
  }
  return used;
}

async function loadLiveReviews(url, spots) {
  if (!url) return 0;
  try {
    const res = await fetch(url, { cache: "no-store" });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return applyReviews(parseCsv(await res.text()), spots);
  } catch (err) {
    console.warn("Couldn't load live reviews:", err);
    return 0;
  }
}
