// Turns a date into short text like "now", "5m", "3h", "2d".
// `now` is passed in, so this function always gives the same answer for the same input.
export function timeAgo(isoDate: string, now: number): string {
  const seconds = Math.floor((now - new Date(isoDate).getTime()) / 1000);

  if (seconds < 60) return "now";
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h`;
  const days = Math.floor(hours / 24);
  return `${days}d`;
}
