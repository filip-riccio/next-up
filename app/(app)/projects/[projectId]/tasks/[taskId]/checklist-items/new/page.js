import ChecklistItemCreatePanel from "@/components/checklistItems/ChecklistItemCreatePanel";

export default async function NewChecklistItemPage({ params }) {
  const { projectId, taskId } = await params;

  return <ChecklistItemCreatePanel projectId={projectId} taskId={taskId} />;
}
