import ResourceList from "@/components/ui/ResourceList";
import TaskRow from "./TaskRow";

export default function TaskList({ tasks }) {
  return (
    <ResourceList>
      {tasks.map((task) => (
        <li key={task.id}>
          <TaskRow task={task} />
        </li>
      ))}
    </ResourceList>
  );
}
