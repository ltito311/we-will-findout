// Opening hours in café-local time (America/Jamaica, no DST).
// day: 0 = Sunday. open/close are hours on a 24h clock; null = closed all day.
export interface DayHours {
  day: number;
  label: string;
  open: number | null;
  close: number | null;
}

export const WEEK_HOURS: DayHours[] = [
  { day: 0, label: "Sunday", open: null, close: null },
  { day: 1, label: "Monday", open: 8, close: 20 },
  { day: 2, label: "Tuesday", open: 8, close: 21 },
  { day: 3, label: "Wednesday", open: 8, close: 21 },
  { day: 4, label: "Thursday", open: 8, close: 21 },
  { day: 5, label: "Friday", open: 8, close: 22 },
  { day: 6, label: "Saturday", open: 8, close: 22 },
];

export function formatHour(hour: number): string {
  const h12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${h12} ${hour < 12 ? "AM" : "PM"}`;
}

export function hoursRangeLabel(d: DayHours): string {
  if (d.open == null || d.close == null) return "Closed";
  return `${formatHour(d.open)} – ${formatHour(d.close)}`;
}

/** Current weekday/hour/minute at the café, regardless of visitor timezone. */
export function jamaicaNow(now = new Date()): {
  day: number;
  hour: number;
  minute: number;
} {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Jamaica",
    weekday: "short",
    hour: "numeric",
    minute: "numeric",
    hour12: false,
  }).formatToParts(now);
  const get = (type: string) =>
    parts.find((p) => p.type === type)?.value ?? "";
  const dayIndex = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(
    get("weekday"),
  );
  return {
    day: dayIndex < 0 ? 0 : dayIndex,
    hour: Number(get("hour")) % 24,
    minute: Number(get("minute")),
  };
}

export interface OpenStatus {
  open: boolean;
  label: string;
}

export function openStatus(now = new Date()): OpenStatus {
  const { day, hour, minute } = jamaicaNow(now);
  const today = WEEK_HOURS[day];
  const t = hour + minute / 60;

  if (today.open != null && today.close != null && t >= today.open && t < today.close) {
    return { open: true, label: `Open now · closes ${formatHour(today.close)}` };
  }

  // Find the next opening, starting today (if before opening) then scanning forward.
  if (today.open != null && t < today.open) {
    return { open: false, label: `Closed · opens today ${formatHour(today.open)}` };
  }
  for (let i = 1; i <= 7; i++) {
    const d = WEEK_HOURS[(day + i) % 7];
    if (d.open != null) {
      const dayLabel = i === 1 ? "tomorrow" : d.label;
      return { open: false, label: `Closed · opens ${dayLabel} ${formatHour(d.open)}` };
    }
  }
  return { open: false, label: "Closed" };
}
