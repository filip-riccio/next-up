import ResourceRow from "@/components/ui/ResourceRow";
import styles from "./ChecklistItemRow.module.css";

export default function ChecklistItemRow({ checklistItem }) {
  return (
    <ResourceRow>
      <label className={styles.item}>
        {/* Disabled until ticking items actually saves. */}
        <input type="checkbox" checked={checklistItem.completed} disabled />
        <span
          className={checklistItem.completed ? styles.completed : undefined}
        >
          {checklistItem.label}
        </span>
      </label>
    </ResourceRow>
  );
}
