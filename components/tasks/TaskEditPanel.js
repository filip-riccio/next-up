"use client";

import { usePathname, useRouter } from "next/navigation";
import ResourceFormPanel from "@/components/panels/ResourceFormPanel";
import { panelTransitionTypes } from "@/components/panels/panelMoves";
import PanelMessage from "@/components/ui/PanelMessage";
import DeleteWithConfirm from "@/components/ui/DeleteWithConfirm";
import useApiData from "@/lib/useApiData";
import { tasks, describeError } from "@/lib/api";
import { afterSave } from "@/lib/afterSave";
import TaskForm from "./TaskForm";

// /projects/[id]/tasks/[taskId]/edit. Once the API accepts the change (202)
// the task's card and rows show the new values straight away, with a spinner.
// Delete lives here too, at the bottom, behind a confirm dialog.
export default function TaskEditPanel({ projectId, taskId }) {
  const router = useRouter();
  const pathname = usePathname();
  const taskHref = `/projects/${projectId}/tasks/${taskId}`;
  const { data: task, error, loading } = useApiData(taskId, () =>
    tasks.get(taskId),
  );

  async function handleSave(body, { assignee }) {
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

  async function handleDelete() {
    const projectHref = `/projects/${projectId}`;
    await tasks.remove(taskId);
    // The row stays in the project, dimmed, until the queue worker deletes it.
    afterSave({ resource: "tasks", action: "delete", targetId: taskId });
    router.push(projectHref, {
      transitionTypes: panelTransitionTypes(pathname, projectHref),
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
      <>
        <TaskForm
          projectId={projectId}
          initialValues={task}
          submitLabel="Save Changes"
          cancelHref={taskHref}
          onSave={handleSave}
        />
        <DeleteWithConfirm
          label="Delete task"
          title="Delete task?"
          message={`Delete "${task.name}"? This can't be undone.`}
          onDelete={handleDelete}
        />
      </>
    );
  }

  return <ResourceFormPanel title="Edit Task">{content}</ResourceFormPanel>;
}
