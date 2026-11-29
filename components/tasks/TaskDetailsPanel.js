"use client";

import Panel from "@/components/panels/Panel";
import PanelMessage from "@/components/ui/PanelMessage";
import ChecklistItemList from "@/components/checklistItems/ChecklistItemList";
import useApiData from "@/lib/useApiData";
import { tasks, describeError } from "@/lib/api";
import TaskDetails from "./TaskDetails";

// The task panel: its details, then its checklist. One request gets the
// task with its checklist items and comments.
export default function TaskDetailsPanel({ projectId, taskId }) {
  const { data: task, error, loading } = useApiData(taskId, () =>
    tasks.get(taskId, { include: ["checklist_items", "comments"] }),
  );

  if (loading) {
    return (
      <Panel title="Task Details">
        <PanelMessage>Loading task…</PanelMessage>
      </Panel>
    );
  }

  // Also not found if the task belongs to a different project, so
  // /projects/A/tasks/<a task from B> doesn't show B's task under A.
  if (error || task.project.id !== projectId) {
    const notFound = !error || error.status === 404;
    return (
      <Panel title="Task Details">
        <PanelMessage error>
          {notFound ? "Task not found." : describeError(error)}
        </PanelMessage>
      </Panel>
    );
  }

  return (
    <Panel title="Task Details" header={<TaskDetails task={task} />}>
      {task.checklist_items.length === 0 ? (
        <PanelMessage>No checklist items yet.</PanelMessage>
      ) : (
        <ChecklistItemList
          checklistItems={task.checklist_items}
          baseHref={`/projects/${projectId}/tasks/${taskId}`}
        />
      )}
    </Panel>
  );
}
