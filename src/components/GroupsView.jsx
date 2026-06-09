import { GROUPS } from "../data/groups.js";

export default function GroupsView() {
  return (
    <div className="groups-view">
      <p className="view-note">
        Standings will update once the tournament begins on June 12, 2026. Top 2
        teams from each group advance to Round of 32.
      </p>

      <div className="groups-grid">
        {Object.entries(GROUPS).map(([letter, g]) => (
          <div key={letter} className="group-card">
            <div className="group-card-header">
              <span>
                GROUP <span className="group-letter">{letter}</span>
              </span>
              <div className="group-legend">
                <span className="legend-dot advance">●</span>
                <span className="legend-dot advance2">●</span>
                <span className="legend-dot">●</span>
                <span className="legend-dot">●</span>
              </div>
            </div>

            <table className="group-table">
              <thead>
                <tr>
                  <th>Team</th>
                  <th>P</th>
                  <th>W</th>
                  <th>D</th>
                  <th>L</th>
                  <th>GD</th>
                  <th>Pts</th>
                </tr>
              </thead>
              <tbody>
                {g.teams.map((t, i) => (
                  <tr
                    key={t.n}
                    className={
                      i === 0 ? "row-first" : i === 1 ? "row-second" : ""
                    }
                  >
                    <td>
                      <div className="team-cell">
                        <span className="team-flag-sm">{t.f}</span>
                        <span className="team-name-sm">{t.n}</span>
                      </div>
                    </td>
                    <td>-</td>
                    <td>-</td>
                    <td>-</td>
                    <td>-</td>
                    <td>-</td>
                    <td>-</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </div>
    </div>
  );
}
