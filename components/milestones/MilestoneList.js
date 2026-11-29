import ResourceList from "@/components/ui/ResourceList";
import MilestoneRow from "./MilestoneRow";

// Each row opens its edit form under the project.
export default function MilestoneList({
  milestones,
  projectId,
  empty = "No milestones yet.",
}) {
  return (
    <ResourceList empty={empty}>
      {milestones.map((milestone) => (
        <li key={milestone.id}>
          <MilestoneRow
            milestone={milestone}
            href={`/projects/${projectId}/milestones/${milestone.id}/edit`}
          />
        </li>
      ))}
    </ResourceList>
  );
}
