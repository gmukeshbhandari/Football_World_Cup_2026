import { useState } from "react";
import { MATCHES, STAGE_STYLES } from "../data/matches.js";
import { useMatchFilter } from "../hooks/useMatchFilter.js";
import FilterBar from "./FilterBar.jsx";
import MatchCard from "./MatchCard.jsx";
import MatchModal from "./MatchModal.jsx";
import TodaySection from "./TodaySection.jsx";

function fmtDate(d) {
  return new Date(d + "T12:00:00").toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const STAGE_COUNTS = MATCHES.reduce((acc, m) => {
  acc[m.stage] = (acc[m.stage] || 0) + 1;
  return acc;
}, {});

export default function ScheduleView({ bookmarks, onBookmark }) {
  const [filters, setFilters] = useState({
    search: "",
    stage: "All",
    group: "All",
    team: "All",
  });
  const [modal, setModal] = useState(null);

  const { filtered, byDate } = useMatchFilter(MATCHES, filters);

  const setStage = (s) =>
    setFilters((f) => ({ ...f, stage: f.stage === s ? "All" : s }));

  return (
    <div className="schedule-view">
      {/* ── Today's Matches ── */}
      <TodaySection onMatchClick={setModal} />

      {/* ── Stage Pills ── */}
      <div className="stage-pills">
        {Object.entries(STAGE_COUNTS).map(([s, c]) => {
          const ss = STAGE_STYLES[s];
          const active = filters.stage === s;
          return (
            <button
              key={s}
              className="stage-pill"
              style={{
                background: active ? ss.color : ss.bg,
                color: active ? "#040C18" : ss.color,
                border: `1px solid ${ss.border}`,
                fontWeight: active ? 700 : 500,
              }}
              onClick={() => setStage(s)}
            >
              {s} · {c}
            </button>
          );
        })}
      </div>

      {/* ── Filters ── */}
      <FilterBar
        filters={filters}
        setFilters={setFilters}
        count={filtered.length}
      />

      {/* ── Match List ── */}
      {byDate.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">🔍</div>
          <div className="empty-title">No matches found</div>
          <div className="empty-sub">Try adjusting your filters</div>
        </div>
      ) : (
        byDate.map((day) => (
          <div key={day.date} className="date-section">
            <div className="date-header">
              <span className="date-label">{fmtDate(day.date)}</span>
              <span className="date-nep">{day.nep}</span>
              <span className="date-count">
                {day.matches.length} match{day.matches.length > 1 ? "es" : ""}
              </span>
            </div>
            <div className="matches-grid">
              {day.matches.map((m) => (
                <MatchCard
                  key={m.id}
                  match={m}
                  isBookmarked={bookmarks.has(m.id)}
                  onBookmark={onBookmark}
                  onClick={setModal}
                />
              ))}
            </div>
          </div>
        ))
      )}

      {/* ── Modal ── */}
      {modal && (
        <MatchModal
          match={modal}
          isBookmarked={bookmarks.has(modal.id)}
          onBookmark={onBookmark}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
