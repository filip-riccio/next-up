import ResourceRow from "@/components/ui/ResourceRow";

export default function TaskRow({ task }) {
  return (
    <ResourceRow href={`/projects/${task.projectId}/tasks/${task.id}`}>
      <p>{task.name}</p>
    </ResourceRow>
  );
}
