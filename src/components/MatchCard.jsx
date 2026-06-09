import { STAGE_STYLES } from "../data/matches.js";

const COUNTRY_STYLE = {
  USA: { bg: "#0D1826", color: "#5A9FD4" },
  Mexico: { bg: "#0D1A0D", color: "#5AC462" },
  Canada: { bg: "#1A0D0D", color: "#D46060" },
};

export default function MatchCard({
  match: m,
  isBookmarked,
  onBookmark,
  onClick,
}) {
  const ss = STAGE_STYLES[m.stage] || STAGE_STYLES["Group Stage"];
  const cs = COUNTRY_STYLE[m.vc];

  return (
    <div
      className="match-card"
      style={{ borderLeftColor: ss.color }}
      onClick={() => onClick(m)}
    >
      {/* Top row: stage badge + bookmark */}
      <div className="mc-top">
        <span
          className="stage-badge"
          style={{
            background: ss.bg,
            color: ss.color,
            border: `1px solid ${ss.border}`,
          }}
        >
          {m.stage}
          {m.group ? ` — Grp ${m.group}` : ""}
        </span>

        <button
          className={`bm-btn${isBookmarked ? " active" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            onBookmark(m.id);
          }}
          title={isBookmarked ? "Remove from My List" : "Save to My List"}
        >
          {isBookmarked ? "★" : "☆"}
        </button>
      </div>

      {/* Teams */}
      <div className="mc-teams">
        <div className="mc-team home">
          <span className="mc-flag">{m.hf}</span>
          <span className="mc-name">{m.home}</span>
        </div>

        <div className="mc-vs">
          <span className="vs-label">VS</span>
          <span className="vs-time">{m.time}</span>
        </div>

        <div className="mc-team away">
          <span className="mc-flag">{m.af}</span>
          <span className="mc-name">{m.away}</span>
        </div>
      </div>

      {/* Footer: venue + country */}
      <div className="mc-footer">
        <span className="mc-venue">
          🏟 {m.venue}, {m.city}
        </span>
        {cs && (
          <span
            className="mc-country"
            style={{ background: cs.bg, color: cs.color }}
          >
            {m.vc}
          </span>
        )}
      </div>
    </div>
  );
}
