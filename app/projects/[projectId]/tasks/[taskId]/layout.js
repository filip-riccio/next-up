import { notFound } from "next/navigation";
import Panel from "@/components/panels/Panel";
import TaskDetails from "@/components/tasks/TaskDetails";
import { tasks } from "@/data/tasks";

export default async function TaskLayout({ params, children }) {
  const { projectId, taskId } = await params;
  // Also check the project, so /projects/2/tasks/1 is a 404 rather than
  // showing project 1's task under project 2.
  const task = tasks.find(
    (task) => task.id === taskId && task.projectId === projectId,
  );

  if (!task) {
    notFound();
  }

  return (
    <>
      <Panel title="Task Details" header={<TaskDetails task={task} />} />
      {children}
    </>
  );
}
