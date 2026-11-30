import ChecklistItemCreatePanel from "@/components/checklistItems/ChecklistItemCreatePanel";

export default async function NewChecklistItemPage({ params }) {
  const { taskId } = await params;

  return <ChecklistItemCreatePanel taskId={taskId} />;
}
