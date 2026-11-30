import DetailsCard from "@/components/ui/DetailsCard";
import formatDate from "@/lib/formatDate";
import StatusBadge from "./StatusBadge";
import styles from "./TaskDetails.module.css";

// The task's card: name, description, then status, due date and who has it.
// `collapsed` and `onExpand` go to DetailsCard (see there).
export default function TaskDetails({ task, collapsed, onExpand }) {
  return (
    <DetailsCard
      title={task.name}
      description={task.description}
      pending={task.pending}
      collapsed={collapsed}
      onExpand={onExpand}
    >
      <div className={styles.meta}>
        <StatusBadge status={task.status} />
        {task.due_date && <span>Due {formatDate(task.due_date)}</span>}
        <span>{task.assigned_to?.name ?? "Unassigned"}</span>
      </div>
    </DetailsCard>
  );
}
