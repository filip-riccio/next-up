import ResourceRow from "@/components/ui/ResourceRow";
import formatDate from "@/lib/formatDate";
import StatusBadge from "./StatusBadge";
import styles from "./TaskRow.module.css";

// Tasks inside a project don't include their project, so the list passes
// the project id down for the link.
export default function TaskRow({ task, projectId }) {
  return (
    <ResourceRow href={`/projects/${projectId}/tasks/${task.id}`}>
      <div className={styles.row}>
        <p className={styles.name}>{task.name}</p>
        {task.due_date && (
          <span className={styles.due}>{formatDate(task.due_date)}</span>
        )}
        <StatusBadge status={task.status} />
      </div>
    </ResourceRow>
  );
}
