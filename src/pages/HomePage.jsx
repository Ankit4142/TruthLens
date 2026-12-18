export default function HomePage({ onNavigate }) {
  return (
    <div>
      {/* ── HERO ── */}
      <div className="hero">
        <div className="hero-grid" />
        <div className="hero-glow" />
        <div className="hero-glow2" />

        <div className="hero-badge">
          <div className="hero-badge-dot" />
          Powered by Sightengine AI
        </div>

        <h1 className="hero-title">
          <div>Detect The</div>
          <div className="line2">Artificial</div>
          <div className="line3">Truth.</div>
        </h1>

        <p className="hero-sub">
          Upload any image or video and our advanced AI detection engine will
          analyse it — rating how likely it is to be artificially generated,
          on a scale from 1 to 10.
        </p>

        <button className="hero-cta" onClick={() => onNavigate("check")}>
          Check Your Media
          <span className="hero-cta-arrow">→</span>
        </button>

        <div className="hero-stats">
          {[
            { num: "99.2%", label: "Accuracy" },
            { num: "<2s",   label: "Avg. Analysis" },
            { num: "50MB",  label: "Max File Size" },
            { num: "1–10",  label: "AI Score" },
          ].map((s) => (
            <div className="stat" key={s.label}>
              <div className="stat-num">{s.num}</div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* ── FEATURES ── */}
      <div className="features">
        {[
          {
            icon: "🖼️",
            title: "Image Detection",
            text: "Supports JPG, PNG, WEBP, GIF and more. Detect faces, AI art, deepfakes and synthetic visuals with pinpoint accuracy.",
          },
          {
            icon: "🎬",
            title: "Video Analysis",
            text: "Upload MP4, MOV, AVI and other video formats. Our engine scans frame-by-frame to detect AI-generated video content.",
          },
          {
            icon: "📊",
            title: "Detailed Scoring",
            text: "Get a transparent 1–10 AI score with confidence breakdowns across multiple detection models — not just a yes or no.",
          },
        ].map((f) => (
          <div className="feature-card" key={f.title}>
            <div className="feature-icon">{f.icon}</div>
            <div className="feature-title">{f.title}</div>
            <div className="feature-text">{f.text}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
