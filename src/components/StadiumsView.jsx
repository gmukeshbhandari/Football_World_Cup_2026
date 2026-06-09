import { useState } from "react";
import { STADIUMS } from "../data/stadiums.js";
import { MATCHES } from "../data/matches.js";

const COUNTRY_STYLE = {
  USA: { bg: "#0D1826", color: "#5A9FD4", border: "#1A3860" },
  Mexico: { bg: "#0D1A0D", color: "#5AC462", border: "#1A3018" },
  Canada: { bg: "#1A0D0D", color: "#D46060", border: "#301818" },
};

// Count matches per venue
const MATCH_COUNTS = MATCHES.reduce((acc, m) => {
  acc[m.venue] = (acc[m.venue] || 0) + 1;
  return acc;
}, {});

export default function StadiumsView() {
  const [filter, setFilter] = useState("All");

  const visible =
    filter === "All" ? STADIUMS : STADIUMS.filter((s) => s.vc === filter);

  return (
    <div className="stadiums-view">
      {/* Country filter tabs */}
      <div className="stadium-filters">
        {["All", "USA", "Mexico", "Canada"].map((c) => {
          const cnt =
            c === "All"
              ? STADIUMS.length
              : STADIUMS.filter((s) => s.vc === c).length;
          const cs = COUNTRY_STYLE[c] || {
            bg: "var(--card)",
            color: "var(--gold)",
            border: "var(--border)",
          };
          return (
            <button
              key={c}
              className={`stadium-filter-btn${filter === c ? " active" : ""}`}
              style={
                filter === c
                  ? {
                      background: cs.color,
                      color: "#040C18",
                      border: `1px solid ${cs.color}`,
                    }
                  : {
                      background: cs.bg,
                      color: cs.color,
                      border: `1px solid ${cs.border}`,
                    }
              }
              onClick={() => setFilter(c)}
            >
              {c} ({cnt})
            </button>
          );
        })}
      </div>

      <div className="stadiums-grid">
        {visible.map((s) => {
          const cs = COUNTRY_STYLE[s.vc];
          const matchCount = MATCH_COUNTS[s.name] || 0;
          return (
            <div key={s.name} className="stadium-card">
              <div
                className="stadium-card-header"
                style={{ borderBottom: `2px solid ${cs.color}22` }}
              >
                <div className="stadium-name">{s.name}</div>
                <div className="stadium-city">{s.city}</div>
                <span
                  className="stadium-country-badge"
                  style={{
                    background: cs.bg,
                    color: cs.color,
                    border: `1px solid ${cs.border}`,
                  }}
                >
                  {s.vc}
                </span>
              </div>

              <div className="stadium-card-body">
                {[
                  ["Capacity", s.cap],
                  ["Surface", s.surface],
                  ["Opened", s.opened],
                  [
                    "WC26 Matches",
                    `${matchCount} match${matchCount !== 1 ? "es" : ""}`,
                  ],
                ].map(([label, value]) => (
                  <div key={label} className="stadium-row">
                    <span className="stadium-row-label">{label}</span>
                    <span className="stadium-row-value">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
