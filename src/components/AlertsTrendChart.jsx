import { Line } from "react-chartjs-2";
import {
  Chart, LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend, Filler
} from "chart.js";
import { aggregateAlertsPerHour24h } from "../utils";

Chart.register(LineElement, PointElement, LinearScale, CategoryScale, Tooltip, Legend, Filler);

export default function AlertsTrendChart({ alertsToday }) {
  const { labels, counts } = aggregateAlertsPerHour24h(alertsToday);

  const data = {
    labels,
    datasets: [
      {
        label: "Alerts per hour (last 24h)",
        data: counts,
        tension: 0.3,
        fill: true,
        borderWidth: 2,
        pointRadius: 0,
        // brighter colors on dark bg
        borderColor: "rgba(34,211,238,0.95)",      // cyan-400
        backgroundColor: "rgba(34,211,238,0.15)",  // translucent fill
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    interaction: { mode: "index", intersect: false },
    plugins: {
      legend: { display: false, labels: { color: "#94a3b8" } }, // slate-300
      tooltip: { callbacks: { label: (ctx) => ` ${ctx.parsed.y} alert(s)` } },
    },
    scales: {
      x: {
        ticks: { color: "#94a3b8", maxTicksLimit: 8 },
        grid: { color: "#1f2c45" }, // subtle grid
      },
      y: {
        beginAtZero: true,
        ticks: { color: "#94a3b8", precision: 0 },
        grid: { color: "#1f2c45" },
      },
    },
  };

  return (
    <div className="card" style={{ height: 360 }}>
      <h2>Alerts Trend (Last 24h)</h2>
      <div style={{ height: 300 }}>
        <Line data={data} options={options} />
      </div>
    </div>
  );
}
