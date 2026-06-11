import { STAGE_STYLES } from "../data/matches.js";
import { useMatchStatus } from "../hooks/useMatchStatus.js";
import matchResults from "../data/matchResults.js";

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
  const result = matchResults[String(m.id)] ?? null;
  const { status, minute, countdown } = useMatchStatus(m.date, m.time);

  return (
    <div
      className={`match-card${status === "live" ? " match-card-live" : ""}`}
      style={{ borderLeftColor: status === "live" ? "#EF4444" : ss.color }}
      onClick={() => onClick(m)}
    >
      {/* Top: stage badge + status badges + bookmark */}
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

        <div className="mc-top-right">
          {status === "live" && (
            <span className="mc-live-badge">
              <span className="live-dot" /> LIVE{" "}
              {minute != null ? `${minute}'` : ""}
            </span>
          )}
          {status === "completed" && !result && (
            <span className="mc-ft-badge">FT</span>
          )}
          {status === "upcoming" && countdown && (
            <span className="mc-countdown-badge">in {countdown}</span>
          )}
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
      </div>

      {/* Teams — show score if result exists, otherwise VS */}
      {result ? (
        <div className="mc-scoreline">
          <div className="mc-score-team">
            <span className="mc-flag">{m.hf}</span>
            <span className="mc-name">{m.home}</span>
          </div>
          <div className="mc-score-box">
            <span className="mc-score-num">{result.homeScore}</span>
            <span className="mc-score-sep">–</span>
            <span className="mc-score-num">{result.awayScore}</span>
          </div>
          <div className="mc-score-team mc-score-team-away">
            <span className="mc-flag">{m.af}</span>
            <span className="mc-name">{m.away}</span>
          </div>
        </div>
      ) : (
        <div className="mc-teams">
          <div className="mc-team home">
            <span className="mc-flag">{m.hf}</span>
            <span className="mc-name">{m.home}</span>
          </div>
          <div className="mc-vs">
            <span className="vs-label">VS</span>
            <span
              className="vs-time"
              style={{ color: status === "live" ? "#EF4444" : undefined }}
            >
              {m.time}
            </span>
          </div>
          <div className="mc-team away">
            <span className="mc-flag">{m.af}</span>
            <span className="mc-name">{m.away}</span>
          </div>
        </div>
      )}

      {/* Top scorers preview (first 2 goals) */}
      {result && result.goals && result.goals.length > 0 && (
        <div className="mc-goals-preview">
          {result.goals.slice(0, 3).map((g, i) => {
            const tag = g.isPenalty ? " (pen)" : g.isOwnGoal ? " (og)" : "";
            return (
              <span key={i} className="mc-goal-item">
                ⚽ {g.player}
                {tag} {g.minute}'
              </span>
            );
          })}
          {result.goals.length > 3 && (
            <span className="mc-goal-item mc-goal-more">
              +{result.goals.length - 3} more
            </span>
          )}
        </div>
      )}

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
