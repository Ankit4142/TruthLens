import { getRatingColor } from "../utils/helpers";

export default function ScoreCircle({ score }) {
  const r = 54;
  const circ = 2 * Math.PI * r;
  const pct = (score / 10) * circ;
  const color = getRatingColor(score);

  return (
    <div className="score-circle">
      <svg width="140" height="140" viewBox="0 0 140 140">
        <circle cx="70" cy="70" r={r} fill="none" stroke="#1e2a3a" strokeWidth="10" />
        <circle
          cx="70" cy="70" r={r} fill="none"
          stroke={color} strokeWidth="10"
          strokeDasharray={`${pct} ${circ}`}
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 8px ${color})` }}
        />
      </svg>
      <div className="score-circle-text">
        <span className="score-num" style={{ color }}>{score}</span>
        <span className="score-denom">/10</span>
      </div>
    </div>
  );
}
