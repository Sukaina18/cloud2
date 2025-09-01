export default function Header({ onManualRefresh }) {
  return (
    <div className="header">
      <div className="brand">
        <div className="logo" />
        <h1>MediSys • Analytics</h1>
      </div>
      <button className="refresh" onClick={onManualRefresh} title="Refresh now">
        ↻ Refresh
      </button>
    </div>
  );
}
