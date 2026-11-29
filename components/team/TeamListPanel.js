"use client";

import Panel from "@/components/panels/Panel";
import PanelMessage from "@/components/ui/PanelMessage";
import ResourceList from "@/components/ui/ResourceList";
import useApiData from "@/lib/useApiData";
import { users, tasks, describeError } from "@/lib/api";
import withoutOrphans from "@/lib/withoutOrphans";
import MemberRow from "./MemberRow";

// Everyone on the team with their task counts. The users list has no
// counts, so this loads all tasks too (two requests, side by side) and
// counts them here.
export default function TeamListPanel() {
  const { data, error, loading } = useApiData("team", async () => {
    const [userPage, taskPage] = await Promise.all([
      users.list({ perPage: 100 }),
      tasks.list({ perPage: 100 }),
    ]);
    return { members: userPage.data, tasks: withoutOrphans(taskPage.data) };
  });

  let content;
  if (loading) {
    content = <PanelMessage>Loading team…</PanelMessage>;
  } else if (error) {
    content = <PanelMessage error>{describeError(error)}</PanelMessage>;
  } else {
    content = (
      <ResourceList>
        {data.members.map((member) => {
          const theirs = data.tasks.filter(
            (task) => task.assigned_to?.id === member.id,
          );
          return (
            <li key={member.id}>
              <MemberRow
                member={member}
                taskCount={theirs.length}
                doneCount={theirs.filter((task) => task.status === "done").length}
              />
            </li>
          );
        })}
      </ResourceList>
    );
  }

  return <Panel title="Team">{content}</Panel>;
}
