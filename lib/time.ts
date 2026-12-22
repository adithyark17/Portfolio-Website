export const cities: [string, string][] = [
  ["India", "Asia/Kolkata"], ["Dubai", "Asia/Dubai"], ["Singapore", "Asia/Singapore"], ["Tokyo", "Asia/Tokyo"],
  ["Sydney", "Australia/Sydney"], ["London", "Europe/London"], ["Berlin", "Europe/Berlin"],
  ["New York", "America/New_York"], ["San Francisco", "America/Los_Angeles"],
];

/* Minutes ahead of UTC at a given moment, daylight saving included. */
export function offset(zone: string, at: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: zone, hourCycle: "h23", year: "numeric", month: "numeric", day: "numeric", hour: "numeric", minute: "numeric",
  }).formatToParts(at);
  const n = (type: string) => Number(parts.find((p) => p.type === type)!.value);
  const local = Date.UTC(n("year"), n("month") - 1, n("day"), n("hour"), n("minute"));
  return Math.round((local - Math.floor(at.getTime() / 60000) * 60000) / 60000);
}

/* Hours shared between nine to six there and nine to six in Hyderabad. */
export function overlap(zone: string, at: Date) {
  const gap = Math.abs(offset(zone, at) - offset("Asia/Kolkata", at)) / 60;
  const apart = Math.min(gap, 24 - gap);
  return Math.max(0, 9 - apart);
}
