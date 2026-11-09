import ResourceRow from "@/components/ui/ResourceRow";

export default function TaskRow({ task }) {
  return (
    <ResourceRow>
      <p>{task.name}</p>
    </ResourceRow>
  );
}
