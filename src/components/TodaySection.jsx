import { MATCHES } from "../data/matches.js";
import {
  isToday,
  getTodayNepali,
  isFutureDate,
  getTodayBSDate,
} from "../utils/nepalTime.js";
import { useMatchStatus } from "../hooks/useMatchStatus.js";

// ─── Status badge ─────────────────────────────────────────────────────────────

function StatusBadge({ date, time }) {
  const { status, minute, countdown } = useMatchStatus(date, time);

  if (status === "live") {
    return (
      <div className="ts-badge ts-badge-live">
        <span className="live-dot" />
        LIVE {minute != null ? `${minute}'` : ""}
      </div>
    );
  }
  if (status === "completed") {
    return <div className="ts-badge ts-badge-ft">FT</div>;
  }
  return (
    <div className="ts-badge ts-badge-upcoming">
      {countdown ? `in ${countdown}` : "Upcoming"}
    </div>
  );
}

// ─── Single match row ─────────────────────────────────────────────────────────

function TodayMatchRow({ m, onClick }) {
  const { status } = useMatchStatus(m.date, m.time);

  return (
    <div
      className={`ts-match${status === "live" ? " ts-match-live" : ""}`}
      onClick={() => onClick && onClick(m)}
    >
      <div className="ts-team ts-team-home">
        <span className="ts-flag">{m.hf}</span>
        <span className="ts-team-name">{m.home}</span>
      </div>

      <div className="ts-centre">
        <StatusBadge date={m.date} time={m.time} />
        <span className="ts-kickoff">{m.time}</span>
      </div>

      <div className="ts-team ts-team-away">
        <span className="ts-team-name">{m.away}</span>
        <span className="ts-flag">{m.af}</span>
      </div>
    </div>
  );
}

// ─── Main TodaySection ────────────────────────────────────────────────────────

export default function TodaySection({ onMatchClick }) {
  const today = getTodayNepali();
  const todayMatches = MATCHES.filter((m) => isToday(m.date));
  const nextMatch =
    todayMatches.length === 0
      ? MATCHES.find((m) => isFutureDate(m.date))
      : null;

  // English date — e.g. "Wednesday, June 12"
  const englishDate = new Date(today + "T12:00:00").toLocaleDateString(
    "en-US",
    {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    },
  );

  // Nepali BS date — always computed, e.g. "Jestha 27, 2083"
  const bsDate = getTodayBSDate();

  return (
    <div className="today-section">
      {/* ── Header ── */}
      <div className="ts-header">
        <div className="ts-header-left">
          <span className="ts-today-label">TODAY</span>

          {/* English date */}
          <span className="ts-today-date">{bsDate}</span>

          {/* Nepali BS date — always shown */}
          {bsDate && <span className="ts-today-nep">{englishDate}</span>}
        </div>

        {todayMatches.length > 0 && (
          <span className="ts-match-count">
            {todayMatches.length} match{todayMatches.length > 1 ? "es" : ""}
          </span>
        )}
      </div>

      {/* ── Match rows or empty state ── */}
      {todayMatches.length > 0 ? (
        <div className="ts-matches">
          {todayMatches.map((m) => (
            <TodayMatchRow key={m.id} m={m} onClick={onMatchClick} />
          ))}
        </div>
      ) : (
        <div className="ts-empty">
          <span className="ts-empty-icon">📅</span>
          <div>
            <div className="ts-empty-title">No matches today</div>
            {nextMatch && (
              <div className="ts-empty-sub">
                Next:{" "}
                <strong>
                  {nextMatch.home} vs {nextMatch.away}
                </strong>
                {" · "}
                {new Date(nextMatch.date + "T12:00:00").toLocaleDateString(
                  "en-US",
                  {
                    weekday: "long",
                  },
                )}
                {" . "}
                <span className="ts-next-nep">{nextMatch.nep}</span>
                {" · "}
                {new Date(nextMatch.date + "T12:00:00").toLocaleDateString(
                  "en-US",
                  {
                    month: "long",
                    day: "numeric",
                    year: "numeric",
                  },
                )}
                {" · "}
                {nextMatch.time}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
