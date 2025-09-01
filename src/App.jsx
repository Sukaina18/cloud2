import { useCallback, useEffect, useRef, useState } from "react";
import "./style.css";
import Header from "./components/Header";
import ActivePatientsCard from "./components/ActivePatientsCard";
import RecentAlertsTable from "./components/RecentAlertsTable";
import AlertsTrendChart from "./components/AlertsTrendChart";
import AlertTypeKpis from "./components/AlertTypeKpis";
import PatientModal from "./components/PatientModal";
import { fetchStats } from "./api";
import dayjs from "dayjs";
import { filterLast24h, uniquePatients, countByType } from "./utils";

export default function App() {
  const [alerts24h, setAlerts24h] = useState([]);
  const [active24h, setActive24h] = useState(0);
  const [lastUpdated, setLastUpdated] = useState("—");
  const [typeCounts, setTypeCounts] = useState({});
  const [selectedPid, setSelectedPid] = useState(null);
  const pollRef = useRef(null);

  const load = useCallback(async () => {
    const data = await fetchStats();
    const alerts = Array.isArray(data?.recentAlerts)
      ? data.recentAlerts
      : Array.isArray(data?.alerts)
      ? data.alerts
      : [];

    const last24 = filterLast24h(alerts);
    setAlerts24h(last24);
    setActive24h(uniquePatients(last24));
    setTypeCounts(countByType(last24));
    setLastUpdated(dayjs().format("HH:mm:ss"));
  }, []);

  useEffect(() => {
    load();
    pollRef.current = setInterval(load, 10000);
    return () => clearInterval(pollRef.current);
  }, [load]);

  return (
    <div className="app">
      <Header onManualRefresh={load} />
      <div className="grid">
        <ActivePatientsCard activePatients={active24h} lastUpdated={lastUpdated} />
        <AlertsTrendChart alertsToday={alerts24h} />
        <AlertTypeKpis counts={typeCounts} />
        <div className="card" style={{ gridColumn: "1 / -1" }}>
          <RecentAlertsTable alerts={alerts24h} onSelectPatient={setSelectedPid} />
        </div>
      </div>

      <PatientModal
        open={!!selectedPid}
        onClose={() => setSelectedPid(null)}
        patientId={selectedPid}
        alerts24h={alerts24h}
      />
    </div>
  );
}
