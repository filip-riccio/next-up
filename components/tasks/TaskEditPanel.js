"use client";

import ResourceFormPanel from "@/components/panels/ResourceFormPanel";
import usePanelNavigate from "@/components/panels/usePanelNavigate";
import { loadingStatus } from "@/components/ui/PanelMessage";
import DeleteWithConfirm from "@/components/ui/DeleteWithConfirm";
import useApiData from "@/lib/useApiData";
import { tasks } from "@/lib/api";
import { afterSave } from "@/lib/afterSave";
import { useTaskHref, taskParentHref } from "@/lib/taskHref";
import TaskForm from "./TaskForm";

// .../tasks/[taskId]/edit (under a project, All Tasks or a team member).
// Once the API accepts the change (202)
// the task's card and rows show the new values straight away, with a spinner.
// Delete lives here too, at the bottom, behind a confirm dialog.
export default function TaskEditPanel({ projectId, taskId }) {
  const goTo = usePanelNavigate();
  const taskHref = useTaskHref(taskId);
  const {
    data: task,
    error,
    loading,
  } = useApiData(`task-${taskId}`, () => tasks.get(taskId));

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
    goTo(taskHref);
  }

  async function handleDelete() {
    await tasks.remove(taskId);
    // The row stays in the list it was opened from, dimmed, until the queue
    // worker deletes it.
    afterSave({ resource: "tasks", action: "delete", targetId: taskId });
    goTo(taskParentHref(taskHref));
  }

  const status = loadingStatus({
    loading,
    error,
    what: "task",
    // Under a project, a task from a different project isn't found.
    missing: Boolean(projectId) && task?.project.id !== projectId,
  });

  return (
    <ResourceFormPanel title="Edit Task">
      {status ?? (
        <>
          <TaskForm
            projectId={task?.project.id}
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
      )}
    </ResourceFormPanel>
  );
}
