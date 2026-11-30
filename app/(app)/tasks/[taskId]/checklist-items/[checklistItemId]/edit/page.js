import ChecklistItemEditPanel from "@/components/checklistItems/ChecklistItemEditPanel";

export default async function EditChecklistItemPage({ params }) {
  const { taskId, checklistItemId } = await params;

  return (
    <ChecklistItemEditPanel taskId={taskId} checklistItemId={checklistItemId} />
  );
}
