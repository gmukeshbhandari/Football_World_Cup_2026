export default function Header({ tab, setTab, bmCount }) {
  const tabs = [
    { key: "schedule", label: "Schedule" },
    { key: "groups", label: "Groups" },
    { key: "stadiums", label: "Stadiums" },
    { key: "mylist", label: "My List" },
  ];

  return (
    <header className="header">
      <div className="header-inner">
        <div className="logo">
          <div className="logo-icon">⚽</div>
          <div className="logo-text">
            FIFA WORLD CUP
            <span>2026 · USA / MEXICO / CANADA · 48 Teams · 104 Matches</span>
          </div>
        </div>

        <nav className="tabs">
          {tabs.map((t) => (
            <button
              key={t.key}
              className={`tab${tab === t.key ? " active" : ""}`}
              onClick={() => setTab(t.key)}
            >
              {t.label}
              {t.key === "mylist" && bmCount > 0 && (
                <span className="bm-count">{bmCount}</span>
              )}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
