import { useEffect } from "react";
import { STAGE_STYLES } from "../data/matches.js";

function fmtDate(d) {
  return new Date(d + "T12:00:00").toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function MatchModal({
  match: m,
  isBookmarked,
  onBookmark,
  onClose,
}) {
  const ss = STAGE_STYLES[m.stage] || STAGE_STYLES["Group Stage"];

  // Close on Escape key
  useEffect(() => {
    const handler = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header">
          <span className="modal-stage" style={{ color: ss.color }}>
            {m.stage}
            {m.group ? ` — Group ${m.group}` : ""}
          </span>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">
          {/* Matchup */}
          <div className="modal-matchup">
            <div className="modal-team">
              <span className="modal-flag">{m.hf}</span>
              <span className="modal-team-name">{m.home}</span>
            </div>
            <span className="modal-vs">VS</span>
            <div className="modal-team">
              <span className="modal-flag">{m.af}</span>
              <span className="modal-team-name">{m.away}</span>
            </div>
          </div>

          {/* Details */}
          <div className="modal-details">
            <div className="modal-detail">
              <span className="md-icon">📅</span>
              <div>
                <div className="md-label">Date</div>
                <div className="md-value">{fmtDate(m.date)}</div>
                <div className="md-sub">{m.nep} (Nepali Calendar)</div>
              </div>
            </div>

            <div className="modal-detail">
              <span className="md-icon">🕐</span>
              <div>
                <div className="md-label">Kickoff (Nepal Standard Time)</div>
                <div className="md-value">{m.time}</div>
              </div>
            </div>

            <div className="modal-detail">
              <span className="md-icon">🏟</span>
              <div>
                <div className="md-label">Venue</div>
                <div className="md-value">{m.venue}</div>
                <div className="md-sub">
                  {m.city} · {m.vc}
                </div>
              </div>
            </div>

            <div
              className="modal-detail clickable"
              onClick={() => onBookmark(m.id)}
            >
              <span className="md-icon">{isBookmarked ? "★" : "☆"}</span>
              <div>
                <div className="md-label">My List</div>
                <div
                  className="md-value"
                  style={{ color: isBookmarked ? "#F0A500" : "inherit" }}
                >
                  {isBookmarked ? "Saved ✓" : "Save to My List"}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
