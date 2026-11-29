"use client";

import ResourceFormPanel from "@/components/panels/ResourceFormPanel";
import PanelMessage from "@/components/ui/PanelMessage";
import useApiData from "@/lib/useApiData";
import { checklistItems, describeError } from "@/lib/api";
import ChecklistItemForm from "./ChecklistItemForm";

// Loads one checklist item into the edit form. Saving comes in C4.
export default function ChecklistItemEditPanel({
  projectId,
  taskId,
  checklistItemId,
}) {
  const { data: checklistItem, error, loading } = useApiData(
    checklistItemId,
    () => checklistItems.get(checklistItemId),
  );
  const taskHref = `/projects/${projectId}/tasks/${taskId}`;

  let content;
  if (loading) {
    content = <PanelMessage>Loading checklist item…</PanelMessage>;
  } else if (error || checklistItem.task_id !== taskId) {
    // Also not found if the item belongs to a different task.
    const notFound = !error || error.status === 404;
    content = (
      <PanelMessage error>
        {notFound ? "Checklist item not found." : describeError(error)}
      </PanelMessage>
    );
  } else {
    content = (
      <ChecklistItemForm
        taskId={taskId}
        initialValues={checklistItem}
        submitLabel="Save"
        cancelHref={taskHref}
      />
    );
  }

  return (
    <ResourceFormPanel title="Edit Checklist Item">{content}</ResourceFormPanel>
  );
}
