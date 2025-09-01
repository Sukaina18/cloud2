export default function AlertTypeKpis({ counts }) {
  const items = [
    { key: "HIGH_BP", label: "High BP" },
    { key: "TACHYCARDIA", label: "Tachycardia" },
    { key: "LOW_SPO2", label: "Low SpO₂" },
    { key: "INACTIVITY", label: "Inactivity" },
    { key: "OTHER", label: "Other" },
  ];
  return (
    <div className="card">
      <h2>Alert Summary (Last 24h)</h2>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        {items.map(it => (
          <div key={it.key} className="kpi" style={{ fontSize: 14 }}>
            <strong style={{ marginRight: 6 }}>{it.label}:</strong> {counts?.[it.key] ?? 0}
          </div>
        ))}
      </div>
    </div>
  );
}
