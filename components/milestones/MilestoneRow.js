import ResourceRow from "@/components/ui/ResourceRow";
import formatDate from "@/lib/formatDate";
import styles from "./MilestoneRow.module.css";

// Not a link yet: milestones get their own panel when they get forms (C3).
export default function MilestoneRow({ milestone }) {
  const done = Boolean(milestone.completed_at);

  return (
    <ResourceRow>
      <div className={styles.row}>
        <p className={done ? `${styles.title} ${styles.done}` : styles.title}>
          {milestone.title}
        </p>
        {done ? (
          <span className={styles.complete}>✓ Done</span>
        ) : (
          milestone.due_date && (
            <span className={styles.due}>
              Due {formatDate(milestone.due_date)}
            </span>
          )
        )}
      </div>
    </ResourceRow>
  );
}
