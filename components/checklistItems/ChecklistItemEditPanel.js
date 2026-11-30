"use client";

import ResourceFormPanel from "@/components/panels/ResourceFormPanel";
import usePanelNavigate from "@/components/panels/usePanelNavigate";
import { loadingStatus } from "@/components/ui/PanelMessage";
import DeleteWithConfirm from "@/components/ui/DeleteWithConfirm";
import useApiData from "@/lib/useApiData";
import { checklistItems } from "@/lib/api";
import { afterSave } from "@/lib/afterSave";
import { useTaskHref } from "@/lib/taskHref";
import ChecklistItemForm from "./ChecklistItemForm";

// .../checklist-items/[id]/edit, opened from the item's Edit link. Saving
// and deleting both go back to the task, where the row shows pending until
// the queue worker is done.
export default function ChecklistItemEditPanel({ taskId, checklistItemId }) {
  const goTo = usePanelNavigate();
  const taskHref = useTaskHref(taskId);
  const {
    data: checklistItem,
    error,
    loading,
  } = useApiData(`checklist-item-${checklistItemId}`, () =>
    checklistItems.get(checklistItemId),
  );

  async function handleSave(body) {
    await checklistItems.update(checklistItemId, body);
    afterSave({
      resource: "checklist-items",
      action: "update",
      targetId: checklistItemId,
      fields: { label: body.label },
    });
    goTo(taskHref);
  }

  async function handleDelete() {
    await checklistItems.remove(checklistItemId);
    afterSave({
      resource: "checklist-items",
      action: "delete",
      targetId: checklistItemId,
    });
    goTo(taskHref);
  }

  const status = loadingStatus({
    loading,
    error,
    what: "checklist item",
    missing: checklistItem?.task_id !== taskId,
  });

  return (
    <ResourceFormPanel title="Edit Checklist Item">
      {status ?? (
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
      )}
    </ResourceFormPanel>
  );
}
