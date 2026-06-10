/**
 * Nepal Time Utilities
 * Nepal Standard Time = UTC+5:45 (no daylight saving, always fixed)
 */

const NPT_OFFSET_MS = (5 * 60 + 45) * 60 * 1000; // 345 minutes in ms

// ─────────────────────────────────────────────────────────
// Core: get current Nepal time
// ─────────────────────────────────────────────────────────

/**
 * Returns a Date object representing the current moment in Nepal time.
 * (We shift the UTC clock forward by 5h45m so date/time getters
 *  return Nepal values when you call .getHours(), .getDate(), etc.)
 */
export function getNepaliNow() {
  const now = new Date();
  // UTC ms + offset = Nepal ms
  const utcMs = now.getTime() + now.getTimezoneOffset() * 60_000;
  return new Date(utcMs + NPT_OFFSET_MS);
}

/**
 * Today's date as "YYYY-MM-DD" in Nepal timezone.
 */
export function getTodayNepali() {
  const n = getNepaliNow();
  const y = n.getFullYear();
  const m = String(n.getMonth() + 1).padStart(2, "0");
  const d = String(n.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

// ─────────────────────────────────────────────────────────
// Parse a match kickoff into a real UTC Date
// ─────────────────────────────────────────────────────────

/**
 * The match times in matches.js are already in Nepal time (NPT).
 * This converts them to a proper UTC Date for comparison with new Date().
 *
 * @param {string} date  "2026-06-12"
 * @param {string} time  "12:45 AM"  or  "10:45 PM"
 * @returns {Date} UTC Date of kickoff
 */
export function parseKickoff(date, time) {
  const match = time.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return null;

  let h = parseInt(match[1], 10);
  const min = parseInt(match[2], 10);
  const period = match[3].toUpperCase();

  // 12-hour → 24-hour
  if (period === "AM" && h === 12) h = 0;
  if (period === "PM" && h !== 12) h += 12;

  const [year, month, day] = date.split("-").map(Number);

  // Treat h:min as Nepal time → subtract offset to get UTC
  const nepaliMs = Date.UTC(year, month - 1, day, h, min, 0);
  return new Date(nepaliMs - NPT_OFFSET_MS);
}

// ─────────────────────────────────────────────────────────
// Match status
// ─────────────────────────────────────────────────────────

const MATCH_DURATION_MS = 110 * 60_000; // 110 min (90 + stoppages)

/**
 * @returns {'upcoming' | 'live' | 'completed'}
 */
export function getMatchStatus(date, time) {
  const kickoff = parseKickoff(date, time);
  if (!kickoff) return "upcoming";

  const now = Date.now();

  if (now < kickoff.getTime()) return "upcoming";
  if (now > kickoff.getTime() + MATCH_DURATION_MS) return "completed";
  return "live";
}

/**
 * Minutes remaining until kickoff (negative = already started).
 */
export function minutesUntilKickoff(date, time) {
  const kickoff = parseKickoff(date, time);
  if (!kickoff) return null;
  return Math.ceil((kickoff.getTime() - Date.now()) / 60_000);
}

/**
 * Current minute of play (if live). Returns 1–110.
 */
export function matchMinute(date, time) {
  const kickoff = parseKickoff(date, time);
  if (!kickoff) return null;
  return Math.max(1, Math.floor((Date.now() - kickoff.getTime()) / 60_000));
}

/**
 * Human-readable countdown: "2h 30m", "45m", "< 1m"
 */
export function formatCountdown(minutes) {
  if (minutes <= 0) return "< 1m";
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

/**
 * Returns true if match.date equals today in Nepal.
 */
export function isToday(date) {
  return date === getTodayNepali();
}

/**
 * Returns true if match.date is in the future (Nepal timezone).
 */
export function isFutureDate(date) {
  return date > getTodayNepali();
}

// ─────────────────────────────────────────────────────────
// Bikram Sambat (BS) date for today
// Covers the full World Cup 2026 period (May–August 2026)
// Verified against match data in matches.js
// ─────────────────────────────────────────────────────────

const BS_MONTHS_2083 = [
  { adStart: "2026-04-14", name: "Baisakh", bsYear: 2083 }, // Baisakh 1  = Apr 14
  { adStart: "2026-05-15", name: "Jestha", bsYear: 2083 }, // Jestha 1   = May 15  (verified: Jestha 29 = Jun 12)
  { adStart: "2026-06-15", name: "Ashar", bsYear: 2083 }, // Ashar 1    = Jun 15  (verified from matches.js)
  { adStart: "2026-07-17", name: "Shrawan", bsYear: 2083 }, // Shrawan 1  = Jul 17  (verified: Shrawan 3 = Jul 19)
  { adStart: "2026-08-17", name: "Bhadra", bsYear: 2083 }, // Bhadra 1   = Aug 17
];

/**
 * Returns today's Bikram Sambat date as a readable string.
 * e.g. "Jestha 27, 2083"
 */
export function getTodayBSDate() {
  const todayStr = getTodayNepali(); // "YYYY-MM-DD" in Nepal timezone

  for (let i = BS_MONTHS_2083.length - 1; i >= 0; i--) {
    if (todayStr >= BS_MONTHS_2083[i].adStart) {
      const startMs = new Date(
        BS_MONTHS_2083[i].adStart + "T12:00:00",
      ).getTime();
      const todayMs = new Date(todayStr + "T12:00:00").getTime();
      const day = Math.floor((todayMs - startMs) / 86_400_000) + 1;
      return `${BS_MONTHS_2083[i].name} ${day}, ${BS_MONTHS_2083[i].bsYear}`;
    }
  }

  return ""; // date out of covered range
}
