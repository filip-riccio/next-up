import { notFound } from "next/navigation";
import ResourceFormPanel from "@/components/panels/ResourceFormPanel";
import ChecklistItemForm from "@/components/checklistItems/ChecklistItemForm";
import { checklistItems } from "@/data/checklistItems";

export default async function EditChecklistItemPage({ params }) {
  const { projectId, taskId, checklistItemId } = await params;
  // The task layout has already checked the task belongs to the project.
  const checklistItem = checklistItems.find(
    (checklistItem) =>
      checklistItem.id === checklistItemId && checklistItem.taskId === taskId,
  );

  if (!checklistItem) {
    notFound();
  }

  return (
    <ResourceFormPanel title="Edit Checklist Item">
      <ChecklistItemForm
        initialValues={checklistItem}
        submitLabel="Save"
        cancelHref={`/projects/${projectId}/tasks/${taskId}`}
      />
    </ResourceFormPanel>
  );
}
