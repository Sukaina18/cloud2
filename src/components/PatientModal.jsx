import { useMemo } from "react";
import { fmt, getTs, alertsForPatient } from "../utils";

export default function PatientModal({ open, onClose, patientId, alerts24h }) {
  // Short-circuit render if closed or no patient selected
  if (!open || !patientId) return null;

  // Stable, sorted list of this patient's alerts (last 24h)
  const rows = useMemo(() => {
    const arr = alertsForPatient(alerts24h, patientId);
    return arr.sort((a, b) => {
      const tb = getTs(b) ?? 0;
      const ta = getTs(a) ?? 0;
      return tb - ta;
    });
  }, [alerts24h, patientId]);

  return (
    <div style={backdrop} onClick={onClose}>
      <div style={sheet} className="card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2>Patient {patientId} — Alerts (Last 24h)</h2>
          <button className="refresh" onClick={onClose}>Close ✕</button>
        </div>

        <div className="table-wrap" style={{ marginTop: 10 }}>
          <table>
            <thead>
              <tr>
                <th>Time</th>
                <th>Type</th>
                <th>Value</th>
                <th>Threshold</th>
              </tr>
            </thead>
            <tbody>
              {rows.length > 0 ? (
                rows.map((a, i) => (
                  <tr key={i}>
                    <td>{fmt.time(getTs(a))}</td>
                    <td>{a.type}</td>
                    <td>{a.value ?? a.metric ?? "—"}</td>
                    <td>{a.threshold ?? "—"}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} style={{ textAlign: "center", color: "#94a3b8" }}>
                    No alerts for this patient in the last 24 hours.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

const backdrop = {
  position: "fixed",
  inset: 0,
  background: "rgba(0,0,0,0.5)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  padding: 16,
  zIndex: 50,
};

const sheet = { width: "min(720px, 96vw)", maxHeight: "90vh", overflow: "auto" };
