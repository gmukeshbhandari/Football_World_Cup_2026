import { useEffect } from "react";
import { STAGE_STYLES } from "../data/matches.js";
import matchResults from "../data/matchResults.js";

function fmtDate(d) {
  return new Date(d + "T12:00:00").toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

// ─── Scoreline ────────────────────────────────────────────────────────────────
function Scoreline({ result, home, away, hf, af }) {
  return (
    <div className="modal-scoreline">
      <div className="modal-score-team">
        <span className="modal-score-flag">{hf}</span>
        <span className="modal-score-name">{home}</span>
      </div>
      <div className="modal-score-centre">
        <div className="modal-score-numbers">
          <span className="modal-score-num">{result.homeScore}</span>
          <span className="modal-score-dash">—</span>
          <span className="modal-score-num">{result.awayScore}</span>
        </div>
        <span className="modal-score-ft">FT</span>
      </div>
      <div className="modal-score-team">
        <span className="modal-score-flag">{af}</span>
        <span className="modal-score-name">{away}</span>
      </div>
    </div>
  );
}

// ─── Goals list ───────────────────────────────────────────────────────────────
function GoalsList({ goals }) {
  if (!goals || goals.length === 0) return null;

  // Split into home goals and away goals (own goals go to the other side)
  const homeGoals = goals.filter(
    (g) =>
      (g.team === "home" && !g.isOwnGoal) || (g.team === "away" && g.isOwnGoal),
  );
  const awayGoals = goals.filter(
    (g) =>
      (g.team === "away" && !g.isOwnGoal) || (g.team === "home" && g.isOwnGoal),
  );

  function GoalTag({ g }) {
    const tag = g.isPenalty ? " (pen)" : g.isOwnGoal ? " (og)" : "";
    return (
      <div className="goal-row">
        <span className="goal-icon">⚽</span>
        <span className="goal-player">{g.player}</span>
        <span className="goal-tag">{tag}</span>
        <span className="goal-minute">{g.minute}'</span>
      </div>
    );
  }

  return (
    <div className="modal-goals">
      <div className="modal-goals-col">
        {homeGoals.map((g, i) => (
          <GoalTag key={i} g={g} />
        ))}
      </div>
      <div className="modal-goals-divider" />
      <div className="modal-goals-col modal-goals-col-away">
        {awayGoals.map((g, i) => (
          <GoalTag key={i} g={g} />
        ))}
      </div>
    </div>
  );
}

// ─── Cards list ───────────────────────────────────────────────────────────────
function CardsList({ cards }) {
  if (!cards || cards.length === 0) return null;

  const homeCards = cards.filter((c) => c.team === "home");
  const awayCards = cards.filter((c) => c.team === "away");

  const ICONS = { yellow: "🟨", red: "🟥", "yellow-red": "🟨🟥" };

  function CardRow({ c }) {
    return (
      <div className="card-row">
        <span className="card-icon">{ICONS[c.type] ?? "🟨"}</span>
        <span className="card-player">{c.player}</span>
        <span className="card-minute">{c.minute}'</span>
      </div>
    );
  }

  return (
    <div className="modal-cards">
      <div className="modal-section-title">Cards</div>
      <div className="modal-goals">
        <div className="modal-goals-col">
          {homeCards.map((c, i) => (
            <CardRow key={i} c={c} />
          ))}
        </div>
        <div className="modal-goals-divider" />
        <div className="modal-goals-col modal-goals-col-away">
          {awayCards.map((c, i) => (
            <CardRow key={i} c={c} />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Main modal ───────────────────────────────────────────────────────────────
export default function MatchModal({
  match: m,
  isBookmarked,
  onBookmark,
  onClose,
}) {
  const ss = STAGE_STYLES[m.stage] || STAGE_STYLES["Group Stage"];
  const result = matchResults[String(m.id)] ?? null;
  const hasResult = result !== null;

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
        {/* ── Header ── */}
        <div className="modal-header">
          <span className="modal-stage" style={{ color: ss.color }}>
            {m.stage}
            {m.group ? ` — Group ${m.group}` : ""}
          </span>
          <button className="modal-close" onClick={onClose}>
            ✕
          </button>
        </div>

        <div className="modal-body">
          {/* ── Score or matchup ── */}
          {hasResult ? (
            <Scoreline
              result={result}
              home={m.home}
              away={m.away}
              hf={m.hf}
              af={m.af}
            />
          ) : (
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
          )}

          {/* ── Goals ── */}
          {hasResult && <GoalsList goals={result.goals} />}

          {/* ── Cards ── */}
          {hasResult && <CardsList cards={result.cards} />}

          {/* ── Match details ── */}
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

            {hasResult && result.referee && (
              <div className="modal-detail">
                <span className="md-icon">🟡</span>
                <div>
                  <div className="md-label">Referee</div>
                  <div className="md-value">{result.referee}</div>
                </div>
              </div>
            )}

            {hasResult && result.attendance && (
              <div className="modal-detail">
                <span className="md-icon">👥</span>
                <div>
                  <div className="md-label">Attendance</div>
                  <div className="md-value">
                    {typeof result.attendance === "number"
                      ? result.attendance.toLocaleString()
                      : result.attendance}
                  </div>
                </div>
              </div>
            )}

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
