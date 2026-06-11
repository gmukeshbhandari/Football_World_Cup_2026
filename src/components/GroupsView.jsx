import { GROUPS } from "../data/groups.js";
import standings from "../data/standings.js";

// Flag lookup from groups.js
const FLAG_MAP = {};
Object.values(GROUPS).forEach(({ teams }) => {
  teams.forEach(({ n, f }) => {
    FLAG_MAP[n] = f;
  });
});

function GroupCard({ letter }) {
  const rows = standings[letter] ?? [];
  const hasData = rows.some((r) => r.P > 0);

  return (
    <div className="group-card">
      <div className="group-card-header">
        <span>
          GROUP <span className="group-letter">{letter}</span>
        </span>
        <div className="group-legend">
          <span className="legend-dot advance" title="Advances">
            ●
          </span>
          <span className="legend-dot advance2" title="May advance">
            ●
          </span>
          <span className="legend-dot">●</span>
          <span className="legend-dot">●</span>
        </div>
      </div>

      <table className="group-table">
        <thead>
          <tr>
            <th>Team</th>
            <th title="Played">P</th>
            <th title="Won">W</th>
            <th title="Drawn">D</th>
            <th title="Lost">L</th>
            <th title="Goal Difference">GD</th>
            <th title="Points">Pts</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={row.team}
              className={i === 0 ? "row-first" : i === 1 ? "row-second" : ""}
            >
              <td>
                <div className="team-cell">
                  <span className="team-flag-sm">
                    {FLAG_MAP[row.team] ?? "🏳️"}
                  </span>
                  <span className="team-name-sm">{row.team}</span>
                </div>
              </td>
              <td>{hasData ? row.P : "-"}</td>
              <td>{hasData ? row.W : "-"}</td>
              <td>{hasData ? row.D : "-"}</td>
              <td>{hasData ? row.L : "-"}</td>
              <td
                className={
                  hasData
                    ? row.GD > 0
                      ? "gd-pos"
                      : row.GD < 0
                        ? "gd-neg"
                        : ""
                    : ""
                }
              >
                {hasData ? (row.GD > 0 ? `+${row.GD}` : row.GD) : "-"}
              </td>
              <td className={hasData && i < 2 ? "pts-highlight" : ""}>
                {hasData ? row.Pts : "-"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function GroupsView() {
  return (
    <div className="groups-view">
      <p className="view-note">
        Top 2 teams from each group advance to the Round of 32. Updated manually
        after each match day.
      </p>
      <div className="groups-grid">
        {Object.keys(GROUPS).map((letter) => (
          <GroupCard key={letter} letter={letter} />
        ))}
      </div>
    </div>
  );
}
