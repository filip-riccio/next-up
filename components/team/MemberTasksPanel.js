"use client";

import Panel from "@/components/panels/Panel";
import { loadingStatus } from "@/components/ui/PanelMessage";
import TaskList from "@/components/tasks/TaskList";
import DetailsCard from "@/components/ui/DetailsCard";
import loadTeam from "./loadTeam";
import useApiData from "@/lib/useApiData";
import { usePending, applyPending } from "@/lib/pending";

// One team member and the tasks assigned to them, across every project.
// There's no single-user route in the API, so it finds them in the list
// (see loadTeam).
export default function MemberTasksPanel({ userId }) {
  const { data, error, loading } = useApiData("team", loadTeam);
  const pending = usePending("tasks");

  const member = data?.members.find((user) => user.id === userId);
  const status = loadingStatus({
    loading,
    error,
    what: "team member",
    missing: !member,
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
        <DetailsCard title={member.name} description={member.email.address} />
      }
    >
      <TaskList
        tasks={theirTasks}
        basePath={`/team/${userId}/tasks`}
        showProject
        showAssignee={false}
        empty="No tasks assigned."
      />
    </Panel>
  );
}
