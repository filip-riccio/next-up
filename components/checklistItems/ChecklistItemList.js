import ResourceList from "@/components/ui/ResourceList";
import ChecklistItemRow from "./ChecklistItemRow";

// baseHref is the task's URL; each item's edit link is built from it.
export default function ChecklistItemList({
  checklistItems,
  baseHref,
  empty = "No checklist items yet.",
}) {
  return (
    <ResourceList empty={empty}>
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
