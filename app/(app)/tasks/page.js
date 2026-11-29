import Breadcrumb from "@/components/navigation/Breadcrumb";
import PanelArea from "@/components/panels/PanelArea";
import AllTasksPanel from "@/components/tasks/AllTasksPanel";

// Each task links into its project's task panel under /projects.
export default function TasksPage() {
  return (
    <>
      <Breadcrumb />
      <PanelArea>
        <AllTasksPanel />
      </PanelArea>
    </>
  );
}
