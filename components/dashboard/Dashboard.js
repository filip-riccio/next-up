"use client";

import PanelMessage from "@/components/ui/PanelMessage";
import useApiData from "@/lib/useApiData";
import { tasks, milestones, describeError } from "@/lib/api";
import StatCard from "./StatCard";
import styles from "./Dashboard.module.css";

// Today as "2026-11-30", the same format as the API's due dates, so the two
// can be compared as plain strings. (en-CA happens to write dates this way.)
function todayString() {
  return new Date().toLocaleDateString("en-CA");
}

// An overview of everything: task counts by status, and what's overdue.
// Two requests, side by side: every task and every milestone (up to 100).
export default function Dashboard() {
  const { data, error, loading } = useApiData("dashboard", async () => {
    const [taskPage, milestonePage] = await Promise.all([
      tasks.list({ perPage: 100 }),
      milestones.list({ perPage: 100 }),
    ]);
    return { tasks: taskPage.data, milestones: milestonePage.data };
  });

  let content;
  if (loading) {
    content = <PanelMessage>Loading dashboard…</PanelMessage>;
  } else if (error) {
    content = <PanelMessage error>{describeError(error)}</PanelMessage>;
  } else {
    const today = todayString();
    const count = (status) =>
      data.tasks.filter((task) => task.status === status).length;
    const overdue = data.tasks.filter(
      (task) => task.status !== "done" && task.due_date && task.due_date < today,
    ).length;

    content = (
      // Two cards per row on phones, all four in a row from md up.
      <div className={`${styles.stats} grid-cols-2 md:grid-cols-4`}>
        <StatCard label="To do" value={count("todo")} />
        <StatCard label="In progress" value={count("in_progress")} />
        <StatCard label="Done" value={count("done")} />
        <StatCard label="Overdue" value={overdue} alert={overdue > 0} />
      </div>
    );
  }

  return (
    // Full width on phones (no sidebar column), beside the sidebar from md up.
    <main className={`${styles.dashboard} col-span-full md:col-[2/-1]`}>
      <h1 className={styles.title}>Dashboard</h1>
      {content}
    </main>
  );
}
