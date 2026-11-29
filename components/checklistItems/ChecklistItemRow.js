import Link from "next/link";
import ResourceRow from "@/components/ui/ResourceRow";
import styles from "./ChecklistItemRow.module.css";

export default function ChecklistItemRow({ checklistItem, editHref }) {
  // The API sends completed as 1 or 0, not true or false.
  const completed = Boolean(checklistItem.completed);

  return (
    <ResourceRow>
      <div className={styles.item}>
        <label className={styles.check}>
          {/* Disabled until ticking items actually saves. */}
          <input type="checkbox" checked={completed} disabled />
          <span
            className={completed ? styles.completed : undefined}
          >
            {checklistItem.label}
          </span>
        </label>
        <Link href={editHref} className={styles.edit}>
          Edit
        </Link>
      </div>
    </ResourceRow>
  );
}
