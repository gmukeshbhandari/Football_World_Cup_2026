import { useMemo } from "react";

/**
 * useMatchFilter — filters and groups MATCHES array
 * @param {Array}  matches  - full list of matches
 * @param {Object} filters  - { search, stage, group, team }
 * @returns { filtered, byDate }
 */
export function useMatchFilter(matches, filters) {
  const filtered = useMemo(() => {
    return matches.filter((m) => {
      // Stage
      if (filters.stage !== "All" && m.stage !== filters.stage) return false;
      // Group
      if (filters.group !== "All" && m.group !== filters.group) return false;
      // Team
      if (
        filters.team !== "All" &&
        m.home !== filters.team &&
        m.away !== filters.team
      )
        return false;
      // Search
      if (filters.search) {
        const q = filters.search.toLowerCase();
        const hit =
          m.home.toLowerCase().includes(q) ||
          m.away.toLowerCase().includes(q) ||
          m.venue.toLowerCase().includes(q) ||
          m.city.toLowerCase().includes(q);
        if (!hit) return false;
      }
      return true;
    });
  }, [matches, filters]);

  const byDate = useMemo(() => {
    const map = {};
    filtered.forEach((m) => {
      if (!map[m.date]) map[m.date] = { date: m.date, nep: m.nep, matches: [] };
      map[m.date].matches.push(m);
    });
    return Object.values(map).sort((a, b) => a.date.localeCompare(b.date));
  }, [filtered]);

  return { filtered, byDate };
}
