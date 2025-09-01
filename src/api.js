import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE,
  timeout: 10000,
});

export async function fetchStats() {
  const res = await api.get("/stats");
  return res.data; // { activePatients?, recentAlerts: [...] }
}

/**
 * Placeholder kept for future telemetry work.
 * Safe no-op: returns [] if endpoint doesn't exist or errors.
 */
export async function fetchTelemetryByPatient(patientId) {
  try {
    const res = await api.get(
      `/telemetry?patientId=${encodeURIComponent(patientId)}&window=24h`
    );
    return res.data;
  } catch {
    return [];
  }
}
