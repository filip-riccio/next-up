import Link from "next/link";
import ResourceRow from "@/components/ui/ResourceRow";
import styles from "./ChecklistItemRow.module.css";

export default function ChecklistItemRow({ checklistItem, editHref }) {
  return (
    <ResourceRow>
      <div className={styles.item}>
        <label className={styles.check}>
          {/* Disabled until ticking items actually saves. */}
          <input type="checkbox" checked={checklistItem.completed} disabled />
          <span
            className={checklistItem.completed ? styles.completed : undefined}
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
