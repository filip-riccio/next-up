import StatCard from "@/components/ui/StatCard";
import ProgressBar from "@/components/ui/ProgressBar";
import formatDate from "@/lib/formatDate";
import { isOverdue, todayString } from "@/lib/dates";
import styles from "./ProjectStats.module.css";

// The three cards between a project's details and its tabs: how many tasks
// are overdue, the next milestone that isn't done, and how much is done.
// Worked out from the tasks and milestones the panel already has.
export default function ProjectStats({ tasks, milestones }) {
  const today = todayString();
  const overdue = tasks.filter((task) => isOverdue(task, today)).length;

  const done = tasks.filter((task) => task.status === "done").length;
  const percent =
    tasks.length === 0 ? 0 : Math.round((done / tasks.length) * 100);

  // The soonest due milestone that isn't completed. Ones without a due
  // date go last.
  const next = milestones
    .filter((milestone) => !milestone.completed_at)
    .sort((a, b) =>
      (a.due_date ?? "9999").localeCompare(b.due_date ?? "9999"),
    )[0];

  let nextDate = "None";
  let nextTitle = "All done";
  if (next) {
    nextDate = next.due_date ? formatDate(next.due_date) : "No date";
    nextTitle = next.title;
  }

  return (
    <div className={styles.stats}>
      <StatCard
        compact
        label="Overdue"
        value={overdue}
        note={overdue === 1 ? "task" : "tasks"}
        alert={overdue > 0}
      />

      <StatCard compact label="Up next" value={nextDate} note={nextTitle} />

      <StatCard compact label="Done" value={`${percent}%`}>
        <ProgressBar percent={percent} label="Tasks done" />
      </StatCard>
    </div>
  );
}
