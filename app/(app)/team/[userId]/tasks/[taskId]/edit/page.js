import TaskEditPanel from "@/components/tasks/TaskEditPanel";

export default async function EditTaskPage({ params }) {
  const { taskId } = await params;

  return <TaskEditPanel taskId={taskId} />;
}
