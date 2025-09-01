import dayjs from "dayjs";

// ----- Timestamps -----
export function getTs(alert) {
  // Accept epoch ms, ISO string, or common fallbacks
  return alert?.ts_ms ?? alert?.ts_iso ?? alert?.timestamp ?? alert?.time ?? alert?.createdAt;
}

export const fmt = {
  num: (n) => (n ?? 0).toLocaleString(),
  time: (ts) => {
    if (!ts && ts !== 0) return "—";
    const d = typeof ts === "number" ? dayjs(ts) : dayjs(ts);
    return d.isValid() ? d.format("YYYY-MM-DD HH:mm:ss") : "—";
  },
};

// ----- Time windows -----
export function inLast24h(ts) {
  const d = typeof ts === "number" ? dayjs(ts) : dayjs(ts);
  return d.isAfter(dayjs().subtract(24, "hour")) && d.isBefore(dayjs().add(1, "minute"));
}

export function filterLast24h(alerts = []) {
  return alerts.filter((a) => inLast24h(getTs(a)));
}

// ----- Active patients -----
export function uniquePatients(alerts = []) {
  const s = new Set();
  for (const a of alerts) if (a?.patientId != null) s.add(a.patientId);
  return s.size;
}

// ----- Types & KPIs -----
export function normalizeType(t) {
  const x = (t || "").toUpperCase();
  if (x.includes("HIGH_BP") || x.includes("BP")) return "HIGH_BP";
  if (x.includes("TACHYCARDIA") || x === "HR") return "TACHYCARDIA";
  if (x.includes("LOW_SPO2") || x.includes("SPO2") || x === "OX") return "LOW_SPO2";
  if (x.includes("INACTIVITY") || x.includes("PROLONGED_INACTIVITY")) return "INACTIVITY";
  return "OTHER";
}

export function countByType(alerts = []) {
  const out = { HIGH_BP: 0, TACHYCARDIA: 0, LOW_SPO2: 0, INACTIVITY: 0, OTHER: 0 };
  for (const a of alerts) out[normalizeType(a.type)]++;
  return out;
}

// ----- Patient helpers -----
export function alertsForPatient(alerts = [], patientId) {
  return alerts.filter((a) => a?.patientId === patientId && inLast24h(getTs(a)));
}

// ----- Aggregation for chart -----
export function aggregateAlertsPerHour24h(alerts = []) {
  const labels = [];
  const counts = [];
  for (let i = 23; i >= 0; i--) {
    const h = dayjs().subtract(i, "hour");
    labels.push(h.format("HH:00"));
    counts.push(0);
  }
  for (const a of alerts) {
    const ts = getTs(a);
    if (!inLast24h(ts)) continue;
    const diffH = Math.floor(dayjs().diff(dayjs(ts), "hour", true));
    const idx = 23 - Math.min(Math.max(diffH, 0), 23);
    counts[idx] += 1;
  }
  return { labels, counts };
}
