"use client";

import PanelMessage from "@/components/ui/PanelMessage";
import ResourceList from "@/components/ui/ResourceList";
import TaskList from "@/components/tasks/TaskList";
import useApiData from "@/lib/useApiData";
import useSession from "@/lib/useSession";
import { usePending, applyPending } from "@/lib/pending";
import { tasks, milestones, describeError } from "@/lib/api";
import withoutOrphans from "@/lib/withoutOrphans";
import StatCard from "./StatCard";
import MilestoneProgress from "./MilestoneProgress";
import styles from "./Dashboard.module.css";

// Today as "2026-11-30", the same format as the API's due dates, so the two
// can be compared as plain strings. (en-CA happens to write dates this way.)
function todayString() {
  return new Date().toLocaleDateString("en-CA");
}

// Groups milestones by project: [{ id, name, done, total }], by name.
function progressByProject(allMilestones) {
  const projects = {};
  for (const milestone of allMilestones) {
    const project = (projects[milestone.project.id] ??= {
      id: milestone.project.id,
      name: milestone.project.name,
      done: 0,
      total: 0,
    });
    project.total++;
    if (milestone.completed_at) project.done++;
  }
  return Object.values(projects).sort((a, b) => a.name.localeCompare(b.name));
}

// An overview of everything: task counts by status, what's overdue, the
// logged-in user's open tasks, and each project's milestone progress.
// Two requests, side by side: every task and every milestone (up to 100).
export default function Dashboard() {
  const { user } = useSession();
  const pending = usePending("tasks");
  const pendingMilestones = usePending("milestones");
  const { data, error, loading } = useApiData("dashboard", async () => {
    const [taskPage, milestonePage] = await Promise.all([
      tasks.list({ perPage: 100 }),
      milestones.list({ perPage: 100 }),
    ]);
    return {
      tasks: withoutOrphans(taskPage.data),
      milestones: withoutOrphans(milestonePage.data),
    };
  });

  let content;
  if (loading) {
    content = <PanelMessage>Loading dashboard…</PanelMessage>;
  } else if (error) {
    content = <PanelMessage error>{describeError(error)}</PanelMessage>;
  } else {
    const today = todayString();
    // Task saves still waiting on the queue worker count straight away.
    const allTasks = applyPending(data.tasks, pending);
    const count = (status) =>
      allTasks.filter((task) => task.status === status).length;
    const overdue = allTasks.filter(
      (task) => task.status !== "done" && task.due_date && task.due_date < today,
    ).length;

    // Mine and not done, soonest due first (no due date goes last).
    const myTasks = allTasks
      .filter((task) => task.assigned_to?.id === user?.id && task.status !== "done")
      .sort((a, b) => (a.due_date ?? "9999").localeCompare(b.due_date ?? "9999"));

    const progress = progressByProject(
      applyPending(data.milestones, pendingMilestones),
    );

    content = (
      <>
        {/* Two cards per row on phones, all four in a row from md up. */}
        <div className={`${styles.stats} grid-cols-2 md:grid-cols-4`}>
          <StatCard label="To do" value={count("todo")} />
          <StatCard label="In progress" value={count("in_progress")} />
          <StatCard label="Done" value={count("done")} />
          <StatCard label="Overdue" value={overdue} alert={overdue > 0} />
        </div>

        {/* Stacked on phones, side by side from md up. */}
        <div className={`${styles.sections} grid-cols-1 md:grid-cols-2`}>
          <section>
            <h2 className={styles.sectionTitle}>My tasks</h2>
            {myTasks.length === 0 ? (
              <PanelMessage>Nothing open. Nice.</PanelMessage>
            ) : (
              <TaskList tasks={myTasks} />
            )}
          </section>

          <section>
            <h2 className={styles.sectionTitle}>Milestones</h2>
            {progress.length === 0 ? (
              <PanelMessage>No milestones yet.</PanelMessage>
            ) : (
              <ResourceList>
                {progress.map((project) => (
                  <li key={project.id}>
                    <MilestoneProgress
                      projectName={project.name}
                      done={project.done}
                      total={project.total}
                    />
                  </li>
                ))}
              </ResourceList>
            )}
          </section>
        </div>
      </>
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
