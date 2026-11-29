"use client";

import Panel from "@/components/panels/Panel";
import { loadingStatus } from "@/components/ui/PanelMessage";
import ResourceList from "@/components/ui/ResourceList";
import useApiData from "@/lib/useApiData";
import loadTeam from "./loadTeam";
import MemberRow from "./MemberRow";

// Everyone on the team with their task counts, counted here from all the
// tasks (see loadTeam).
export default function TeamListPanel() {
  const { data, error, loading } = useApiData("team", loadTeam);

  let content = loadingStatus({ loading, error, what: "team" });
  if (!content) {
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
                doneCount={
                  theirs.filter((task) => task.status === "done").length
                }
              />
            </li>
          );
        })}
      </ResourceList>
    );
  }

  return <Panel title="Team">{content}</Panel>;
}
