import formatDate from "@/lib/formatDate";
import Spinner from "@/components/ui/Spinner";
import StatusBadge from "./StatusBadge";
import styles from "./TaskDetails.module.css";

// `task.pending`: an edit is still being saved. The spinner's slot is always
// there, so the name never re-wraps when it comes and goes.
export default function TaskDetails({ task }) {
  return (
    <div className={styles.details}>
      <div className={styles.top}>
        <h2 className={styles.name}>{task.name}</h2>
        <span className={styles.spinnerSlot}>
          {task.pending && <Spinner />}
        </span>
      </div>
      {task.description && (
        <p className={styles.description}>{task.description}</p>
      )}
      <div className={styles.meta}>
        <StatusBadge status={task.status} />
        {task.due_date && <span>Due {formatDate(task.due_date)}</span>}
        <span>{task.assigned_to?.name ?? "Unassigned"}</span>
      </div>
    </div>
  );
}
