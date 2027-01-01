// Backup file for the offline Windows app (and the monthly e-mailed backup).
// One compressed JSON file (.json.gz): every collection the reports need, as {id, data}.
// Student photos and login accounts are not included.
import { S } from "./core.js";
import * as C from "./core.js";

export const BACKUP_COLLECTIONS = ["classes", "students", "activities", "duty", "sports_exempt", "clinic", "kitchen", "leaves", "competitions", "competition_results", "particulars"];
export const BACKUP_CONFIG = ["dutyRules", "academicYear", "signature", "leaveRules"];
const arr = (x) => (Array.isArray(x) ? x : []);

/** Firestore values to plain JSON (timestamps become ISO text). */
export function plain(v) {
  if (v == null || typeof v !== "object") return v;
  if (typeof v.toDate === "function") { try { return v.toDate().toISOString(); } catch { return null; } }
  if (Array.isArray(v)) return v.map(plain);
  const o = {}; for (const [k, x] of Object.entries(v)) o[k] = plain(x);
  return o;
}

export function packBackup(raw, from, now = new Date()) {
  return { format: "jamia-backup", version: 1, createdAt: now.toISOString(), sessionsFrom: from || "", raw };
}
export function isBackup(b) {
  return !!b && b.format === "jamia-backup" && b.version === 1 && b.raw && Array.isArray(b.raw.students) && Array.isArray(b.raw.sessions);
}
export const emptyRaw = () => ({ ...Object.fromEntries(BACKUP_COLLECTIONS.map((n) => [n, []])), sessions: [], dutyRules: null, academicYear: null, signature: null, leaveRules: null });

/** Add a backup's records to what is already held: same id = newest copy wins, config is replaced. */
export function mergeRaw(base, inc) {
  const out = { ...emptyRaw(), ...base };
  for (const n of [...BACKUP_COLLECTIONS, "sessions"]) {
    const m = new Map((out[n] || []).map((x) => [x.id, x]));
    for (const x of arr(inc[n])) m.set(x.id, x);
    out[n] = [...m.values()];
  }
  for (const n of BACKUP_CONFIG) if (inc[n] != null) out[n] = inc[n];
  return out;
}

/** Fill the shared state S (same mapping as the website) and return the sessions. */
export function fillState(raw) {
  const r = { ...emptyRaw(), ...raw };
  S.classes = r.classes.map((x) => ({ id: x.id, name: x.data.name || x.id, order: x.data.order || 0 })).sort((a, b) => a.order - b.order);
  S.students = r.students.map((x) => ({ id: x.id, name: x.data.name || "", country: x.data.country || "", aims: x.data.aims || "", regNo: x.data.regNo || "", classId: x.data.classId || "", active: x.data.active !== false }));
  S.activities = r.activities.map((x) => ({ id: x.id, name: x.data.name || x.id, group: x.data.group || "", type: x.data.type || "attendance", order: x.data.order || 0, active: x.data.active !== false, multi: !!x.data.multi })).sort((a, b) => a.order - b.order);
  const dr = r.dutyRules; S.dutyRules = dr ? { day: arr(dr.day), night: arr(dr.night), nightNext: arr(dr.nightNext) } : C.DEFAULT_DUTY_RULES;
  const ay = r.academicYear; S.academicYear = ay && ay.sm ? { sm: ay.sm, sd: ay.sd, em: ay.em, ed: ay.ed } : C.DEFAULT_ACADEMIC_YEAR;
  S.signature = r.signature && r.signature.data ? r.signature.data : null;
  S.dutyDays = {}; for (const x of r.duty) S.dutyDays[x.id] = { day: arr(x.data.day), night: arr(x.data.night) };
  S.kitchen = {}; for (const x of r.kitchen) { if (x.id === "list") continue; S.kitchen[x.id] = { roster: arr(x.data.roster), marks: x.data.marks || {} }; }
  S.sportsEx = r.sports_exempt.map((x) => ({ id: x.id, studentId: x.data.studentId || "", kind: x.data.kind || "duty", from: x.data.from || "", to: x.data.to || "", note: x.data.note || "" }));
  S.clinic = r.clinic.map((x) => ({ id: x.id, studentId: x.data.studentId || "", classId: x.data.classId || "", date: x.data.date || "", ailments: arr(x.data.ailments), place: x.data.place || "hostel", by: x.data.by || "", byUid: x.data.byUid || "" }));
  S.leaves = r.leaves.map((x) => ({ id: x.id, studentId: x.data.studentId || "", classId: x.data.classId || "", reason: x.data.reason || "personal", from: x.data.from || "", to: x.data.to || "", by: x.data.by || "", byUid: x.data.byUid || "" }));
  const lr = r.leaveRules, df = C.DEFAULT_LEAVE_RULES;
  S.leaveRules = lr ? { thu: Array.isArray(lr.thu) ? lr.thu : df.thu, fri: Array.isArray(lr.fri) ? lr.fri : df.fri, sat: Array.isArray(lr.sat) ? lr.sat : df.sat } : df;
  S.competitions = r.competitions.map((x) => ({ id: x.id, name: x.data.name || x.id, active: x.data.active !== false, order: x.data.order || 0 })).sort((a, b) => a.order - b.order);
  S.compResults = r.competition_results.map((x) => ({ id: x.id, date: x.data.date || "", competitionId: x.data.competitionId || "", name: x.data.name || "", p1: arr(x.data.p1), p2: arr(x.data.p2), p3: arr(x.data.p3), by: x.data.by || "", byUid: x.data.byUid || "" }));
  S.particulars = {}; for (const x of r.particulars) S.particulars[x.id] = { d: x.data.d || {}, updatedAt: null, by: x.data.byName || "" };
  S.photos = S.photos || {};
  return r.sessions.map((x) => ({ id: x.id, classId: x.data.classId || "", date: x.data.date || "", activityId: x.data.activityId || "", takerName: x.data.takerName || "", takerUid: x.data.takerUid || "", pair: x.data.pair || "", roster: arr(x.data.roster), marks: x.data.marks || {}, base: x.data.base || "P", n: x.data.n || 0, title: x.data.title || "" }));
}

/** Compress text to a gzip Blob (browser). */
export async function gzipBlob(text) {
  const cs = new Blob([text]).stream().pipeThrough(new CompressionStream("gzip"));
  return new Response(cs).blob();
}
