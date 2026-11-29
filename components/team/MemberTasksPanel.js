"use client";

import Panel from "@/components/panels/Panel";
import PanelMessage from "@/components/ui/PanelMessage";
import TaskList from "@/components/tasks/TaskList";
import useApiData from "@/lib/useApiData";
import { usePending, applyPending } from "@/lib/pending";
import { users, tasks, describeError } from "@/lib/api";
import withoutOrphans from "@/lib/withoutOrphans";
import styles from "./MemberTasksPanel.module.css";

// One team member and the tasks assigned to them, across every project.
// There's no single-user route in the API, so it finds them in the list.
export default function MemberTasksPanel({ userId }) {
  const { data, error, loading } = useApiData(userId, async () => {
    const [userPage, taskPage] = await Promise.all([
      users.list({ perPage: 100 }),
      tasks.list({ perPage: 100 }),
    ]);
    return {
      member: userPage.data.find((user) => user.id === userId),
      tasks: withoutOrphans(taskPage.data),
    };
  });
  const pending = usePending("tasks");

  if (loading) {
    return (
      <Panel title="Team Member">
        <PanelMessage>Loading…</PanelMessage>
      </Panel>
    );
  }

  if (error || !data.member) {
    return (
      <Panel title="Team Member">
        <PanelMessage error>
          {error ? describeError(error) : "Team member not found."}
        </PanelMessage>
      </Panel>
    );
  }

  // Pending saves first, then theirs: an edit can change who it's assigned to.
  const theirTasks = applyPending(data.tasks, pending).filter(
    (task) => task.assigned_to?.id === userId,
  );

  return (
    <Panel
      title="Team Member"
      header={
        <div className={styles.card}>
          <h2 className={styles.name}>{data.member.name}</h2>
          <p className={styles.email}>{data.member.email.address}</p>
        </div>
      }
    >
      {theirTasks.length === 0 ? (
        <PanelMessage>No tasks assigned.</PanelMessage>
      ) : (
        <TaskList tasks={theirTasks} />
      )}
    </Panel>
  );
}
