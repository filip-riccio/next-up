"use client";

import Panel from "@/components/panels/Panel";
import PanelMessage, { loadingStatus } from "@/components/ui/PanelMessage";
import TaskList from "@/components/tasks/TaskList";
import DetailsCard from "@/components/ui/DetailsCard";
import useApiData from "@/lib/useApiData";
import { usePending, applyPending } from "@/lib/pending";
import { users, tasks } from "@/lib/api";
import withoutOrphans from "@/lib/withoutOrphans";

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

  const status = loadingStatus({
    loading,
    error,
    what: "team member",
    missing: !data?.member,
  });
  if (status) return <Panel title="Team Member">{status}</Panel>;

  // Pending saves first, then theirs: an edit can change who it's assigned to.
  const theirTasks = applyPending(data.tasks, pending).filter(
    (task) => task.assigned_to?.id === userId,
  );

  return (
    <Panel
      title="Team Member"
      header={
        <DetailsCard
          title={data.member.name}
          description={data.member.email.address}
        />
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
