import TaskCreatePanel from "@/components/tasks/TaskCreatePanel";

export default async function NewTaskPage({ params }) {
  const { projectId } = await params;

  return <TaskCreatePanel projectId={projectId} />;
}
