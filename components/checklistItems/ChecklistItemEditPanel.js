"use client";

import { usePathname, useRouter } from "next/navigation";
import ResourceFormPanel from "@/components/panels/ResourceFormPanel";
import { panelTransitionTypes } from "@/components/panels/panelMoves";
import PanelMessage from "@/components/ui/PanelMessage";
import DeleteWithConfirm from "@/components/ui/DeleteWithConfirm";
import useApiData from "@/lib/useApiData";
import { checklistItems, describeError } from "@/lib/api";
import { afterSave } from "@/lib/afterSave";
import ChecklistItemForm from "./ChecklistItemForm";

// .../checklist-items/[id]/edit, opened from the item's Edit link. Saving
// and deleting both go back to the task, where the row shows pending until
// the queue worker is done.
export default function ChecklistItemEditPanel({
  projectId,
  taskId,
  checklistItemId,
}) {
  const router = useRouter();
  const pathname = usePathname();
  const taskHref = `/projects/${projectId}/tasks/${taskId}`;
  const { data: checklistItem, error, loading } = useApiData(
    checklistItemId,
    () => checklistItems.get(checklistItemId),
  );

  function goBack() {
    router.push(taskHref, {
      transitionTypes: panelTransitionTypes(pathname, taskHref),
    });
  }

  async function handleSave(body) {
    await checklistItems.update(checklistItemId, body);
    afterSave({
      resource: "checklist-items",
      action: "update",
      targetId: checklistItemId,
      fields: { label: body.label },
    });
    goBack();
  }

  async function handleDelete() {
    await checklistItems.remove(checklistItemId);
    afterSave({
      resource: "checklist-items",
      action: "delete",
      targetId: checklistItemId,
    });
    goBack();
  }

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
      <>
        <ChecklistItemForm
          taskId={taskId}
          initialValues={checklistItem}
          submitLabel="Save Changes"
          cancelHref={taskHref}
          onSave={handleSave}
        />
        <DeleteWithConfirm
          label="Delete item"
          title="Delete checklist item?"
          message={`Delete "${checklistItem.label}"? This can't be undone.`}
          onDelete={handleDelete}
        />
      </>
    );
  }

  return (
    <ResourceFormPanel title="Edit Checklist Item">{content}</ResourceFormPanel>
  );
}
