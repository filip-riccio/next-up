import ResourceRow from "@/components/ui/ResourceRow";
import formatDate from "@/lib/formatDate";
import styles from "./MilestoneRow.module.css";

// `href` opens the milestone's edit form (milestones have no details panel).
export default function MilestoneRow({ milestone, href }) {
  const done = Boolean(milestone.completed_at);

  return (
    <ResourceRow href={href} pending={milestone.pending}>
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
