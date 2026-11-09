import ResourceList from "@/components/ui/ResourceList";
import ChecklistItemRow from "./ChecklistItemRow";

// baseHref is the task's URL; each item's edit link is built from it.
export default function ChecklistItemList({ checklistItems, baseHref }) {
  return (
    <ResourceList>
      {checklistItems.map((checklistItem) => (
        <li key={checklistItem.id}>
          <ChecklistItemRow
            checklistItem={checklistItem}
            editHref={`${baseHref}/checklist-items/${checklistItem.id}/edit`}
          />
        </li>
      ))}
    </ResourceList>
  );
}
