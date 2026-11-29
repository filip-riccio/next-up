import ChecklistItemEditPanel from "@/components/checklistItems/ChecklistItemEditPanel";

export default async function EditChecklistItemPage({ params }) {
  const { projectId, taskId, checklistItemId } = await params;

  return (
    <ChecklistItemEditPanel
      projectId={projectId}
      taskId={taskId}
      checklistItemId={checklistItemId}
    />
  );
}
