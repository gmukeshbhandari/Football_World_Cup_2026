import { ALL_STAGES, MATCHES } from "../data/matches.js";

const ALL_TEAMS = [
  ...new Set(
    MATCHES.flatMap((m) =>
      (m.home !== "TBD" ? [m.home] : []).concat(
        m.away !== "TBD" ? [m.away] : [],
      ),
    ),
  ),
].sort();

export default function FilterBar({ filters, setFilters, count }) {
  const update = (key, val) => setFilters((f) => ({ ...f, [key]: val }));

  const reset = () =>
    setFilters({ search: "", stage: "All", group: "All", team: "All" });

  return (
    <div className="filter-bar">
      <div className="search-wrap">
        <span className="search-icon">🔍</span>
        <input
          type="text"
          placeholder="Search teams, venues, cities…"
          value={filters.search}
          onChange={(e) => update("search", e.target.value)}
        />
      </div>

      <select
        value={filters.stage}
        onChange={(e) => update("stage", e.target.value)}
      >
        {ALL_STAGES.map((s) => (
          <option key={s} value={s}>
            {s}
          </option>
        ))}
      </select>

      <select
        value={filters.group}
        onChange={(e) => update("group", e.target.value)}
      >
        <option value="All">All Groups</option>
        {"ABCDEFGHIJKL".split("").map((g) => (
          <option key={g} value={g}>
            Group {g}
          </option>
        ))}
      </select>

      <select
        value={filters.team}
        onChange={(e) => update("team", e.target.value)}
      >
        <option value="All">All Teams</option>
        {ALL_TEAMS.map((t) => (
          <option key={t} value={t}>
            {t}
          </option>
        ))}
      </select>

      <span className="filter-count">{count} matches</span>

      {(filters.search ||
        filters.stage !== "All" ||
        filters.group !== "All" ||
        filters.team !== "All") && (
        <button className="reset-btn" onClick={reset}>
          Clear ✕
        </button>
      )}
    </div>
  );
}
