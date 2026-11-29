// "2026-12-07" -> "7 Dec". The API sends due dates as plain dates (no
// time), so add midnight local time; on its own the browser reads a bare
// date as UTC, which can land on the day before in some time zones.
const shortDate = new Intl.DateTimeFormat("en-AU", {
  day: "numeric",
  month: "short",
});

export default function formatDate(date) {
  return shortDate.format(new Date(`${date}T00:00:00`));
}
