import formatDate from "@/lib/formatDate";
import StatusBadge from "./StatusBadge";
import styles from "./TaskDetails.module.css";

export default function TaskDetails({ task }) {
  return (
    <div className={styles.details}>
      <h2 className={styles.name}>{task.name}</h2>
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
