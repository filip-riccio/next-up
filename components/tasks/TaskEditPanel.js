"use client";

import { usePathname, useRouter } from "next/navigation";
import ResourceFormPanel from "@/components/panels/ResourceFormPanel";
import { panelTransitionTypes } from "@/components/panels/panelMoves";
import PanelMessage from "@/components/ui/PanelMessage";
import useApiData from "@/lib/useApiData";
import { tasks, describeError } from "@/lib/api";
import { afterSave } from "@/lib/afterSave";
import TaskForm from "./TaskForm";

// /projects/[id]/tasks/[taskId]/edit. Once the API accepts the change (202)
// the task's card and rows show the new values straight away, with a spinner.
export default function TaskEditPanel({ projectId, taskId }) {
  const router = useRouter();
  const pathname = usePathname();
  const taskHref = `/projects/${projectId}/tasks/${taskId}`;
  const { data: task, error, loading } = useApiData(taskId, () =>
    tasks.get(taskId),
  );

  async function handleSave(body, assignee) {
    await tasks.update(taskId, body);
    afterSave({
      resource: "tasks",
      action: "update",
      targetId: taskId,
      fields: {
        name: body.name,
        description: body.description,
        status: body.status,
        due_date: body.due_date,
        assigned_to: assignee,
      },
    });
    router.push(taskHref, {
      transitionTypes: panelTransitionTypes(pathname, taskHref),
    });
  }

  let content;
  if (loading) {
    content = <PanelMessage>Loading task…</PanelMessage>;
  } else if (error || task.project.id !== projectId) {
    const notFound = !error || error.status === 404;
    content = (
      <PanelMessage error>
        {notFound ? "Task not found." : describeError(error)}
      </PanelMessage>
    );
  } else {
    content = (
      <TaskForm
        projectId={projectId}
        initialValues={task}
        submitLabel="Save Changes"
        cancelHref={taskHref}
        onSave={handleSave}
      />
    );
  }

  return <ResourceFormPanel title="Edit Task">{content}</ResourceFormPanel>;
}
