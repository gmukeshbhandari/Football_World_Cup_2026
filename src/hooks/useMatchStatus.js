import { useState, useEffect } from "react";
import {
  getMatchStatus,
  minutesUntilKickoff,
  matchMinute,
  formatCountdown,
} from "../utils/nepalTime.js";

export function useMatchStatus(date, time) {
  // Lazy initializer runs once on mount — correct for the initial render
  const [info, setInfo] = useState(() => {
    const status = getMatchStatus(date, time);
    return {
      status,
      minute: status === "live" ? matchMinute(date, time) : null,
      countdown:
        status === "upcoming"
          ? formatCountdown(minutesUntilKickoff(date, time))
          : null,
    };
  });

  useEffect(() => {
    // compute lives inside the effect — no missing-dep warning
    const compute = () => {
      const status = getMatchStatus(date, time);
      return {
        status,
        minute: status === "live" ? matchMinute(date, time) : null,
        countdown:
          status === "upcoming"
            ? formatCountdown(minutesUntilKickoff(date, time))
            : null,
      };
    };

    // ✅ setState only inside the interval callback, never synchronously
    const id = setInterval(() => setInfo(compute()), 30_000);
    return () => clearInterval(id);
  }, [date, time]);

  return info;
}
