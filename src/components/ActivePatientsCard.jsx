import { fmt } from "../utils";

export default function ActivePatientsCard({ activePatients, lastUpdated }) {
  return (
    <div className="dashboard">

    <div className="card">
      <h2>Active Patients (last 24 hours)</h2>
      <div className="big">{fmt.num(activePatients)}</div>
      <div className="kpis">
        <div className="kpi">Updated: {lastUpdated}</div>
      </div>
    </div>
    </div>

  );
  
}
