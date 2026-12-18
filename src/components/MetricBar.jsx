import { clamp } from "../utils/helpers";

export default function MetricBar({ label, value, color }) {
  const pct = clamp(Math.round(value * 100), 0, 100);

  return (
    <div className="metric">
      <div className="metric-head">
        <span className="metric-name">{label}</span>
        <span className="metric-val" style={{ color }}>{pct}%</span>
      </div>
      <div className="metric-bar">
        <div
          className="metric-fill"
          style={{ width: `${pct}%`, background: color }}
        />
      </div>
    </div>
  );
}
