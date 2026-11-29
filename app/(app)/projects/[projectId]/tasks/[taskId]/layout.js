import TaskDetailsPanel from "@/components/tasks/TaskDetailsPanel";

// The task panel lives in this layout so it stays mounted (and doesn't
// reload) when opening one of its checklist items.
export default async function TaskLayout({ params, children }) {
  const { projectId, taskId } = await params;

  return (
    <>
      <TaskDetailsPanel projectId={projectId} taskId={taskId} />
      {children}
    </>
  );
}
