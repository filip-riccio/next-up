import TaskCreatePanel from "@/components/tasks/TaskCreatePanel";

// No project in the URL, so the form asks which project it's for.
export default function NewTaskPage() {
  return <TaskCreatePanel />;
}
