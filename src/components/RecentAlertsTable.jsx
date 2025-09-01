import { fmt, getTs } from "../utils";

function typeClass(type) {
  const t = (type || "").toUpperCase();
  if (t.includes("HIGH_BP") || t.includes("BP")) return "bp";
  if (t.includes("TACHYCARDIA") || t.includes("HR")) return "hr";
  if (t.includes("LOW_SPO2") || t.includes("SPO2") || t.includes("OX")) return "ox";
  if (t.includes("INACTIVITY")) return "bp"; // reuse amber/red styling for visibility
  return "";
}

export default function RecentAlertsTable({ alerts, onSelectPatient }) {
  return (
    <div className="card">
      <h2>Alerts (Last 24h)</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Time</th>
              <th>Patient</th>
              <th>Type</th>
              <th>Value</th>
              <th>Threshold</th>
            </tr>
          </thead>
          <tbody>
            {(alerts || []).length > 0 ? (
              alerts.map((a, i) => (
                <tr
                  key={i}
                  onClick={() => onSelectPatient?.(a.patientId)}
                  style={{ cursor: onSelectPatient ? "pointer" : "default" }}
                  title={onSelectPatient ? "Click to view patient history" : ""}
                >
                  <td>{fmt.time(getTs(a))}</td>
                  <td>{a.patientId}</td>
                  <td>
                    <span className={`label ${typeClass(a.type)}`}>{a.type}</span>
                  </td>
                  <td>{a.value ?? a.metric ?? "—"}</td>
                  <td>
                    {a.type?.toUpperCase().includes("INACTIVITY")
                      ? `≥${a.threshold}m`
                      : a.threshold ?? "—"}
                  </td>                
                  </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5} style={{ textAlign: "center", color: "#94a3b8" }}>
                  No alerts in the last 24 hours.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="footer-note">
        Rolling window: last 24 hours. Click a row to view patient details.
      </div>
    </div>
  );
}
