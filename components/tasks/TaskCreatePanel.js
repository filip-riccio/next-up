"use client";

import { usePathname, useRouter } from "next/navigation";
import ResourceFormPanel from "@/components/panels/ResourceFormPanel";
import { panelTransitionTypes } from "@/components/panels/panelMoves";
import useApiData from "@/lib/useApiData";
import { projects, tasks } from "@/lib/api";
import { afterSave } from "@/lib/afterSave";
import TaskForm from "./TaskForm";

// /projects/[id]/tasks/new. Once the API accepts the task (202) it shows in
// the project's Tasks tab straight away as pending, and the form slides away.
export default function TaskCreatePanel({ projectId }) {
  const router = useRouter();
  const pathname = usePathname();
  const projectHref = `/projects/${projectId}`;
  // Only for the project's name, so the pending task can show it on lists
  // that mix projects (like /tasks) before the real task comes back.
  const { data: project } = useApiData(projectId, () =>
    projects.get(projectId),
  );

  async function handleSave(body, assignee) {
    await tasks.create(body);
    afterSave({
      resource: "tasks",
      action: "create",
      fields: {
        ...body,
        assigned_to: assignee,
        project: { id: projectId, name: project?.name ?? "" },
      },
    });
    router.push(projectHref, {
      transitionTypes: panelTransitionTypes(pathname, projectHref),
    });
  }

  return (
    <ResourceFormPanel title="New Task">
      <TaskForm
        projectId={projectId}
        submitLabel="Create Task"
        cancelHref={projectHref}
        onSave={handleSave}
      />
    </ResourceFormPanel>
  );
}
