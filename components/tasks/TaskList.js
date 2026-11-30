import ResourceList from "@/components/ui/ResourceList";
import TaskRow from "./TaskRow";

// `basePath` is where the rows link to, so a task opens under the list it
// was clicked in: "/projects/1/tasks", "/tasks" or "/team/2/tasks" (see
// lib/taskHref). `showProject` puts each task's project under its name,
// for lists that mix projects.
// Rows show who each task is assigned to, unless `showAssignee` is false
// (lists of one person's tasks).
export default function TaskList({
  tasks,
  basePath,
  showProject = false,
  showAssignee = true,
  empty = "No tasks yet.",
}) {
  return (
    <ResourceList empty={empty}>
      {tasks.map((task) => (
        <li key={task.id}>
          <TaskRow
            task={task}
            href={`${basePath}/${task.id}`}
            showProject={showProject}
            showAssignee={showAssignee}
          />
        </li>
      ))}
    </ResourceList>
  );
}
