import ResourceRow from "@/components/ui/ResourceRow";
import formatDate from "@/lib/formatDate";
import StatusBadge from "./StatusBadge";

// Tasks inside a project don't include their project, so the list passes
// the project id down for the link. On the all-tasks page each task does
// include its project, and `showProject` puts its name under the task's.
// `showAssignee` adds who it's assigned to (left off on lists that are all
// one person's tasks). Together: "The Getaway · Priya Raman".
export default function TaskRow({
  task,
  projectId,
  showProject,
  showAssignee,
}) {
  const detail = [
    showProject && task.project?.name,
    showAssignee && task.assigned_to?.name,
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <ResourceRow
      href={`/projects/${projectId}/tasks/${task.id}`}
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
