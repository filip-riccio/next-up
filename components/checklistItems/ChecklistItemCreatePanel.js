"use client";

import { usePathname, useRouter } from "next/navigation";
import ResourceFormPanel from "@/components/panels/ResourceFormPanel";
import { panelTransitionTypes } from "@/components/panels/panelMoves";
import { checklistItems } from "@/lib/api";
import { afterSave } from "@/lib/afterSave";
import ChecklistItemForm from "./ChecklistItemForm";

// .../tasks/[taskId]/checklist-items/new. Once the API accepts it (202) the
// item shows at the bottom of the task's checklist straight away as pending.
export default function ChecklistItemCreatePanel({ projectId, taskId }) {
  const router = useRouter();
  const pathname = usePathname();
  const taskHref = `/projects/${projectId}/tasks/${taskId}`;

  async function handleSave(body) {
    await checklistItems.create(body);
    afterSave({ resource: "checklist-items", action: "create", fields: body });
    router.push(taskHref, {
      transitionTypes: panelTransitionTypes(pathname, taskHref),
    });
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
