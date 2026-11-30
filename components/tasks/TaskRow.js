import ResourceRow from "@/components/ui/ResourceRow";
import formatDate from "@/lib/formatDate";
import StatusBadge from "./StatusBadge";

// `href` is where the row goes; the list works it out (see TaskList).
// On the all-tasks page each task includes its project, and `showProject`
// puts its name under the task's.
// `showAssignee` adds who it's assigned to (left off on lists that are all
// one person's tasks). Together: "The Getaway · Priya Raman".
export default function TaskRow({ task, href, showProject, showAssignee }) {
  const detail = [
    showProject && task.project?.name,
    showAssignee && task.assigned_to?.name,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <ResourceRow
      href={href}
      pending={task.pending}
      detail={detail}
      aside={
        <>
          {task.due_date && <span>{formatDate(task.due_date)}</span>}
          <StatusBadge status={task.status} />
        </>
      }
    >
      <p>{task.name}</p>
    </ResourceRow>
  );
}
