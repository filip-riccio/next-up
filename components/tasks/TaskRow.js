import ResourceRow from "@/components/ui/ResourceRow";
import formatDate from "@/lib/formatDate";
import StatusBadge from "./StatusBadge";
import styles from "./TaskRow.module.css";

// Tasks inside a project don't include their project, so the list passes
// the project id down for the link. On the all-tasks page each task does
// include its project, and `showProject` puts its name under the task's.
export default function TaskRow({ task, projectId, showProject }) {
  return (
    <ResourceRow
      href={`/projects/${projectId}/tasks/${task.id}`}
      pending={task.pending}
    >
      <div className={styles.row}>
        <div className={styles.name}>
          <p>{task.name}</p>
          {showProject && (
            <p className={styles.project}>{task.project.name}</p>
          )}
        </div>
        {/* Status and due date stacked and right-aligned, so their edges
            line up from row to row. */}
        <div className={styles.side}>
          {task.due_date && (
            <span className={styles.due}>{formatDate(task.due_date)}</span>
          )}
          <StatusBadge status={task.status} />
        </div>
      </div>
    </ResourceRow>
  );
}
