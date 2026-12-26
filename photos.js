// Registration numbers and student photos.
//  - photos live in Firestore, one document per student: photos/{studentId} = { d: "data:image/jpeg;base64,..." }
//  - the registration number is a field on the student document (regNo)
//  - a "photo pack" file (made from the Milestone magazine and the Shahid folder) is matched to the current students by name

/** letters only, lower case; the title "Hafiz" and one-letter initials do not help to tell people apart */
const words = (s) => String(s || "").toLowerCase().replace(/[\u2018\u2019']/g, "").replace(/[^a-z\u00c0-\u024f ]+/g, " ").split(/\s+/).filter((w) => w.length > 1 && w !== "hafiz");
const bigrams = (s) => { const a = []; for (let i = 0; i < s.length - 1; i++) a.push(s.slice(i, i + 2)); return a; };
const dice = (x, y) => {
  if (x === y) return 1;
  const a = bigrams(x), b = bigrams(y); if (!a.length || !b.length) return 0;
  const m = new Map(); for (const g of a) m.set(g, (m.get(g) || 0) + 1);
  let hit = 0; for (const g of b) { const c = m.get(g); if (c) { hit++; m.set(g, c - 1); } }
  return (2 * hit) / (a.length + b.length);
};
/** 0..1: how likely two spellings are the same person */
export function nameScore(a, b) {
  const A = words(a), B = words(b); if (!A.length || !B.length) return 0;
  const sa = new Set(A), sb = new Set(B);
  const inter = [...sa].filter((w) => sb.has(w)).length, small = Math.min(sa.size, sb.size);
  const sorted = (x) => [...x].sort().join(" ");
  let sc = dice(sorted(sa), sorted(sb));
  if (inter >= 2 && inter === small) sc = Math.max(sc, 0.94);          // every word of the shorter name is in the longer one
  else if (inter >= 2 && inter >= small - 1 && small >= 3) sc = Math.max(sc, 0.86);
  return sc;
}
export const regKey = (s) => String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "");

/** match each current student to at most one person in the pack. -> { sure:[{s,p,score}], check:[...], none:[student] } */
export function matchPeople(students, people) {
  const cand = [];
  students.forEach((s, i) => {
    people.forEach((p, j) => {
      const sc = nameScore(s.name, p.name);
      if (sc >= 0.7) cand.push({ i, j, sc });
    });
  });
  cand.sort((x, y) => y.sc - x.sc);
  const usedS = new Set(), usedP = new Set(), out = [];
  for (const c of cand) {
    if (usedS.has(c.i) || usedP.has(c.j)) continue;
    usedS.add(c.i); usedP.add(c.j); out.push({ s: students[c.i], p: people[c.j], score: c.sc });
  }
  // a student already carrying exactly this registration number is certain, whatever the spelling
  const byReg = new Map(people.map((p, j) => [regKey(p.regNo), j]).filter(([k]) => k));
  for (const s of students) {
    if (usedS.has(students.indexOf(s)) || !s.regNo) continue;
    const j = byReg.get(regKey(s.regNo)); if (j != null && !usedP.has(j)) { usedP.add(j); usedS.add(students.indexOf(s)); out.push({ s, p: people[j], score: 1 }); }
  }
  const sure = out.filter((o) => o.score >= 0.9), check = out.filter((o) => o.score < 0.9).sort((a, b) => b.score - a.score);
  const none = students.filter((s, i) => !usedS.has(i));
  return { sure, check, none, unusedPeople: people.filter((p, j) => !usedP.has(j)) };
}

/** read a picture file and return a small portrait JPEG as a data URL (4:5, centred, a little toward the top) */
export async function photoFromFile(file, w = 200, h = 250, q = 0.78) {
  const url = URL.createObjectURL(file);
  try {
    const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error("That file is not a picture.")); i.src = url; });
    const iw = img.naturalWidth, ih = img.naturalHeight, tr = w / h;
    let sx = 0, sy = 0, sw = iw, sh = ih;
    if (iw / ih > tr) { sw = Math.round(ih * tr); sx = Math.round((iw - sw) / 2); } else { sh = Math.round(iw / tr); sy = Math.round((ih - sh) * 0.1); }
    const c = document.createElement("canvas"); c.width = w; c.height = h;
    const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, w, h); g.drawImage(img, sx, sy, sw, sh, 0, 0, w, h);
    return c.toDataURL("image/jpeg", q);
  } finally { URL.revokeObjectURL(url); }
}
/** search text for a student: matches the name, or the registration number typed with or without spaces */
export const studentMatches = (s, q) => {
  q = String(q || "").trim().toLowerCase(); if (!q) return true;
  return (s.name || "").toLowerCase().includes(q) || regKey(s.regNo).toLowerCase().includes(regKey(q).toLowerCase()) && regKey(q).length >= 3;
};
