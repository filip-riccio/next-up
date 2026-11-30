// Today as "2026-11-30", the same format as the API's due dates, so the two
// can be compared as plain strings. (en-CA happens to write dates this way.)
export function todayString() {
  return new Date().toLocaleDateString("en-CA");
}

// A task that isn't done and was due before today.
export function isOverdue(task, today = todayString()) {
  return (
    task.status !== "done" && Boolean(task.due_date) && task.due_date < today
  );
}
