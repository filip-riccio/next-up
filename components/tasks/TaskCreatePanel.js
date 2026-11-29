"use client";

import { usePathname, useRouter } from "next/navigation";
import ResourceFormPanel from "@/components/panels/ResourceFormPanel";
import { panelTransitionTypes } from "@/components/panels/panelMoves";
import useApiData from "@/lib/useApiData";
import { projects, tasks } from "@/lib/api";
import { afterSave } from "@/lib/afterSave";
import TaskForm from "./TaskForm";

// Two places use this:
//   /projects/[id]/tasks/new  projectId given, goes back to the project
//   /tasks/new                no projectId, the form asks for one, goes
//                             back to /tasks
// Once the API accepts the task (202) it shows in the list straight away as
// pending, and the form slides away.
export default function TaskCreatePanel({ projectId }) {
  const router = useRouter();
  const pathname = usePathname();
  const backHref = projectId ? `/projects/${projectId}` : "/tasks";
  // Inside a project, only for its name, so the pending task can show it on
  // lists that mix projects (like /tasks) before the real task comes back.
  const { data: project } = useApiData(projectId ?? "no-project", () =>
    projectId ? projects.get(projectId) : Promise.resolve(null),
  );

  async function handleSave(body, chosen) {
    await tasks.create(body);
    const taskProject = chosen.project ?? project;
    afterSave({
      resource: "tasks",
      action: "create",
      fields: {
        ...body,
        assigned_to: chosen.assignee,
        project: { id: body.project_id, name: taskProject?.name ?? "" },
      },
    });
    router.push(backHref, {
      transitionTypes: panelTransitionTypes(pathname, backHref),
    });
  }

  return (
    <ResourceFormPanel title="New Task">
      <TaskForm
        projectId={projectId}
        submitLabel="Create Task"
        cancelHref={backHref}
        onSave={handleSave}
      />
    </ResourceFormPanel>
  );
}
