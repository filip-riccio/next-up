import ResourceList from "@/components/ui/ResourceList";
import TaskRow from "./TaskRow";

export default function TaskList({ tasks, projectId }) {
  return (
    <ResourceList>
      {tasks.map((task) => (
        <li key={task.id}>
          <TaskRow task={task} projectId={projectId} />
        </li>
      ))}
    </ResourceList>
  );
}
