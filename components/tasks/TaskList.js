import ResourceList from "@/components/ui/ResourceList";
import TaskCard from "./TaskCard";

export default function TaskList({ tasks }) {
  return (
    <ResourceList>
      {tasks.map((task) => (
        <li key={task.id}>
          <TaskCard task={task} />
        </li>
      ))}
    </ResourceList>
  );
}
