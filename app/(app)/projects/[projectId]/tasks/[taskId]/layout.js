import { notFound } from "next/navigation";
import Panel from "@/components/panels/Panel";
import TaskDetails from "@/components/tasks/TaskDetails";
import ChecklistItemList from "@/components/checklistItems/ChecklistItemList";
import { tasks } from "@/data/tasks";
import { checklistItems } from "@/data/checklistItems";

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

  const taskChecklistItems = checklistItems.filter(
    (checklistItem) => checklistItem.taskId === task.id,
  );

  return (
    <>
      <Panel title="Task Details" header={<TaskDetails task={task} />}>
        <ChecklistItemList
          checklistItems={taskChecklistItems}
          baseHref={`/projects/${projectId}/tasks/${taskId}`}
        />
      </Panel>
      {children}
    </>
  );
}
