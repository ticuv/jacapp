/* Monthly working-time norm (working days x 8h, minus legal holidays on weekdays), the same rule the app uses:
   Codul muncii art. 112 and 139. Dates are handled in UTC so daylight saving never shifts a day. */
const DAY = 86400000;
export const MONTHS = ["Ianuarie", "Februarie", "Martie", "Aprilie", "Mai", "Iunie", "Iulie", "August", "Septembrie", "Octombrie", "Noiembrie", "Decembrie"];
const utc = (y, m, d) => Date.UTC(y, m - 1, d);

/* Orthodox Easter: Meeus' Julian algorithm + 13 days (valid 1900-2099) */
export function easter(y) {
  const d = (19 * (y % 19) + 15) % 30;
  const e = (2 * (y % 4) + 4 * (y % 7) - d + 34) % 7;
  const n = d + e + 114;
  return utc(y, Math.floor(n / 31), (n % 31) + 1) + 13 * DAY;
}

export function holidays(y) {
  const p = easter(y);
  return [
    [utc(y, 1, 1), "Anul Nou"], [utc(y, 1, 2), "A doua zi de Anul Nou"], [utc(y, 1, 6), "Boboteaza"], [utc(y, 1, 7), "Sfântul Ioan"],
    [utc(y, 1, 24), "Unirea Principatelor"], [p - 2 * DAY, "Vinerea Mare"], [p, "Paștele"], [p + DAY, "A doua zi de Paști"],
    [utc(y, 5, 1), "Ziua Muncii"], [utc(y, 6, 1), "Ziua Copilului"], [p + 49 * DAY, "Rusaliile"], [p + 50 * DAY, "A doua zi de Rusalii"],
    [utc(y, 8, 15), "Adormirea Maicii Domnului"], [utc(y, 11, 30), "Sfântul Andrei"], [utc(y, 12, 1), "Ziua Națională"],
    [utc(y, 12, 25), "Crăciunul"], [utc(y, 12, 26), "A doua zi de Crăciun"],
  ].sort((a, b) => a[0] - b[0]);
}
export const isWeekend = (t) => [0, 6].includes(new Date(t).getUTCDay());

export function monthNorm(y, m) {
  const free = new Set(holidays(y).map(([t]) => t));
  let weekdays = 0, off = 0;
  for (let t = utc(y, m, 1); t < Date.UTC(y, m, 1); t += DAY) {
    if (isWeekend(t)) continue;
    weekdays++;
    if (free.has(t)) off++;
  }
  return { month: MONTHS[m - 1], weekdays, off, days: weekdays - off, hours: (weekdays - off) * 8 };
}
export const yearNorm = (y) => MONTHS.map((_, i) => monthNorm(y, i + 1));

/* Shift patterns: the length of the cycle and the shifts inside it, in hours from the first shift's start */
export const PATTERNS = [
  { id: "12-24-12-48", name: "12/24 – 12/48", cycle: 96, shifts: [[0, 12], [36, 12]] },
  { id: "12-48", name: "12/48", cycle: 60, shifts: [[0, 12]] },
  { id: "24-72", name: "24/72", cycle: 96, shifts: [[0, 24]] },
  { id: "24-48", name: "24/48", cycle: 72, shifts: [[0, 24]] },
  { id: "12-24", name: "12/24", cycle: 36, shifts: [[0, 12]] },
];

/* One month of a pattern: for each day, the shift that starts on it and the hours that fall between 00:00 and 24:00 */
export function monthPlan(pattern, startDay, startHour, y, m) {
  const H = 3600000, from = utc(y, m, 1), to = Date.UTC(y, m, 1);
  const days = Array.from({ length: Math.round((to - from) / DAY) }, (_, i) => ({ t: from + i * DAY, hours: 0, start: "" }));
  const first = startDay + startHour * H;
  for (let k = Math.max(0, Math.floor((from - first) / (pattern.cycle * H)) - 1); first + k * pattern.cycle * H < to; k++) {
    for (const [off, len] of pattern.shifts) {
      const a = first + (k * pattern.cycle + off) * H, b = a + len * H;
      for (const d of days) {
        const h = (Math.min(b, d.t + DAY) - Math.max(a, d.t)) / H;
        if (h > 0) d.hours += h;
        if (a >= d.t && a < d.t + DAY) d.start = len === 24 ? "24" : new Date(a).getUTCHours() < 12 ? "Z" : "N";
      }
    }
  }
  return { days, worked: days.reduce((s, d) => s + d.hours, 0) };
}
