import ResourceList from "@/components/ui/ResourceList";
import ChecklistItemRow from "./ChecklistItemRow";

export default function ChecklistItemList({ checklistItems }) {
  return (
    <ResourceList>
      {checklistItems.map((checklistItem) => (
        <li key={checklistItem.id}>
          <ChecklistItemRow checklistItem={checklistItem} />
        </li>
      ))}
    </ResourceList>
  );
}
