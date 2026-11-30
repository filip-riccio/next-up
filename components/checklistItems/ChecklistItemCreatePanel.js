"use client";

import ResourceFormPanel from "@/components/panels/ResourceFormPanel";
import usePanelNavigate from "@/components/panels/usePanelNavigate";
import { checklistItems } from "@/lib/api";
import { afterSave } from "@/lib/afterSave";
import { useTaskHref } from "@/lib/taskHref";
import ChecklistItemForm from "./ChecklistItemForm";

// .../tasks/[taskId]/checklist-items/new. Once the API accepts it (202) the
// item shows at the bottom of the task's checklist straight away as pending.
export default function ChecklistItemCreatePanel({ taskId }) {
  const goTo = usePanelNavigate();
  const taskHref = useTaskHref(taskId);

  async function handleSave(body) {
    await checklistItems.create(body);
    afterSave({ resource: "checklist-items", action: "create", fields: body });
    goTo(taskHref);
  }

  return (
    <ResourceFormPanel title="New Checklist Item">
      <ChecklistItemForm
        taskId={taskId}
        submitLabel="Add Item"
        cancelHref={taskHref}
        onSave={handleSave}
      />
    </ResourceFormPanel>
  );
}
