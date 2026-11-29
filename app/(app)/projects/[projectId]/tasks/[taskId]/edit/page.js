import TaskEditPanel from "@/components/tasks/TaskEditPanel";

export default async function EditTaskPage({ params }) {
  const { projectId, taskId } = await params;

  return <TaskEditPanel projectId={projectId} taskId={taskId} />;
}
