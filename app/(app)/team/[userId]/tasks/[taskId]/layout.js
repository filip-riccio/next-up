import TaskDetailsPanel from "@/components/tasks/TaskDetailsPanel";

// A task opened from a team member's list. Its panel stays while you go deeper (edit,
// checklist, comments); see lib/taskHref for how the panels find their links.
export default async function TaskLayout({ params, children }) {
  const { taskId } = await params;

  return (
    <>
      <TaskDetailsPanel taskId={taskId} />
      {children}
    </>
  );
}
