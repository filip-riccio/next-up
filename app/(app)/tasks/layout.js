import Breadcrumb from "@/components/navigation/Breadcrumb";
import PanelArea from "@/components/panels/PanelArea";
import AllTasksPanel from "@/components/tasks/AllTasksPanel";

// The all-tasks list stays mounted while the new task form is open beside
// it. Each task links into its project's task panel under /projects.
export default function TasksLayout({ children }) {
  return (
    <>
      <Breadcrumb />
      <PanelArea>
        <AllTasksPanel />
        {children}
      </PanelArea>
    </>
  );
}
