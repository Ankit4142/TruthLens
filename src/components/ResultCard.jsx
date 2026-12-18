import ScoreCircle from "./ScoreCircle";
import MetricBar from "./MetricBar";
import { getRatingColor, getRatingLabel } from "../utils/helpers";

export default function ResultCard({ result }) {
  const { score, aiProb, metrics, raw, note } = result;
  const color = getRatingColor(score);
  const label = getRatingLabel(score);

  const defaultDesc =
    score <= 3
      ? "This media appears to be authentic. Low likelihood of AI generation."
      : score <= 6
      ? "Detection is inconclusive. This media shows mixed signals — it could be AI-assisted or heavily edited."
      : "High probability of AI generation. This media was likely created using generative AI tools.";

  return (
    <div className="result-card">
      <div className="result-header">
        <span className="result-header-title">Detection Result</span>
        <span
          className="result-badge"
          style={{
            color,
            background: `${color}18`,
            border: `1px solid ${color}33`,
          }}
        >
          {label}
        </span>
      </div>

      <div className="result-body">
        <div className="score-display">
          <ScoreCircle score={score} />
          <div className="score-info">
            <div className="score-label" style={{ color }}>{label}</div>
            <div className="score-desc">
              AI generation probability:{" "}
              <strong style={{ color }}>{Math.round(aiProb * 100)}%</strong>
              <br /><br />
              {note || defaultDesc}
            </div>
          </div>
        </div>

        {metrics.length > 0 && (
          <div className="metrics">
            {metrics.map((m) => (
              <MetricBar
                key={m.label}
                label={m.label}
                value={m.value}
                color={
                  m.label === "AI Generated" || m.label === "Deepfake"
                    ? getRatingColor(Math.round(m.value * 10))
                    : "#64748b"
                }
              />
            ))}
          </div>
        )}

        <details className="result-raw">
          <summary>▸ View Raw API Response</summary>
          <pre>{JSON.stringify(raw, null, 2)}</pre>
        </details>
      </div>
    </div>
  );
}
