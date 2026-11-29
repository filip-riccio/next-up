import ResourceList from "@/components/ui/ResourceList";
import MilestoneRow from "./MilestoneRow";

export default function MilestoneList({ milestones }) {
  return (
    <ResourceList>
      {milestones.map((milestone) => (
        <li key={milestone.id}>
          <MilestoneRow milestone={milestone} />
        </li>
      ))}
    </ResourceList>
  );
}
