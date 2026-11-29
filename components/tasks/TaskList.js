import ResourceList from "@/components/ui/ResourceList";
import TaskRow from "./TaskRow";

// Pass projectId for one project's tasks. Leave it out on the all-tasks
// page: each task then links using its own project and shows its name.
export default function TaskList({
  tasks,
  projectId,
  empty = "No tasks yet.",
}) {
  return (
    <ResourceList empty={empty}>
      {tasks.map((task) => (
        <li key={task.id}>
          <TaskRow
            task={task}
            projectId={projectId ?? task.project.id}
            showProject={!projectId}
          />
        </li>
      ))}
    </ResourceList>
  );
}
