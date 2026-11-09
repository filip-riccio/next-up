import ResourceCard from "@/components/ui/ResourceCard";

export default function TaskCard({ task }) {
  return (
    <ResourceCard>
      <p>{task.name}</p>
    </ResourceCard>
  );
}
