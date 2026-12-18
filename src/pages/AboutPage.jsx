export default function AboutPage() {
  return (
    <div className="about-page">
      <div className="page-label">// About This Tool</div>
      <h1 className="page-title">How It<br />Works</h1>
      <p className="page-sub">
        TruthLens uses advanced AI vision analysis to examine your media and
        give a transparent, explainable score from 1 to 10.
      </p>

      <div className="about-grid">
        {[
          {
            icon: "🔍",
            title: "Upload & Scan",
            text: "Your file is securely processed through our AI detection pipeline. Nothing is stored on our servers — analysis happens in real time.",
          },
          {
            icon: "🧠",
            title: "Deep Model Analysis",
            text: "The model examines pixel-level patterns, GAN artefacts, frequency analysis, and semantic structure to detect AI generation.",
          },
          {
            icon: "📐",
            title: "Score Calculation",
            text: "The raw AI probability (0–1) is scaled to an intuitive 1–10 score. Confidence breakdowns give you the full picture, not just a verdict.",
          },
          {
            icon: "🔒",
            title: "Privacy First",
            text: "Your media is analysed in-memory over HTTPS. We do not store, log, or retain any uploaded files or results.",
          },
        ].map((c) => (
          <div className="about-cell" key={c.title}>
            <div className="about-cell-icon">{c.icon}</div>
            <div className="about-cell-title">{c.title}</div>
            <div className="about-cell-text">{c.text}</div>
          </div>
        ))}
      </div>

      <div className="divider" />

      <div className="page-label">// Technology Stack</div>
      <h2 style={{ fontSize: "26px", fontWeight: 700, letterSpacing: "-0.5px", marginBottom: "16px" }}>
        Built With
      </h2>
      <div className="tech-row">
        {["React 18", "Vite", "Sightengine API", "Claude Vision", "GenAI Detection", "CSS Variables", "Space Mono", "Syne Font"].map((t) => (
          <span className="tech-tag" key={t}>{t}</span>
        ))}
      </div>

      <div className="divider" />

      <p style={{ fontSize: "13px", color: "var(--muted)", lineHeight: "1.9" }}>
        The 1–10 score is derived from the AI generation probability field,
        multiplied by 10 and rounded. A score of <strong style={{ color: "var(--success)" }}>1–3</strong> suggests real media,{" "}
        <strong style={{ color: "var(--warning)" }}>4–6</strong> is uncertain, and{" "}
        <strong style={{ color: "var(--danger)" }}>7–10</strong> strongly indicates AI generation.
        Results should be used as a guide, not as a definitive legal determination.
      </p>
    </div>
  );
}
