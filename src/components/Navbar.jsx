const PAGES = [
  { id: "home", label: "Home" },
  { id: "check", label: "Check AI" },
  { id: "about", label: "About" },
  { id: "contact", label: "Contact Us" },
];

export default function Navbar({ page, onNavigate }) {
  return (
    <nav className="nav">
      <div className="nav-logo" onClick={() => onNavigate("home")}>
        Truth<span>Lens</span>
      </div>
      <div className="nav-links">
        {PAGES.map((p) => (
          <button
            key={p.id}
            className={`nav-link ${page === p.id ? "active" : ""}`}
            onClick={() => onNavigate(p.id)}
          >
            {p.label}
          </button>
        ))}
      </div>
    </nav>
  );
}
