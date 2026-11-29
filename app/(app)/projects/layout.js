import Breadcrumb from "@/components/navigation/Breadcrumb";
import PanelArea from "@/components/panels/PanelArea";
import ProjectListPanel from "@/components/projects/ProjectListPanel";

export default function ProjectsLayout({ children }) {
  return (
    <>
      <Breadcrumb />
      <PanelArea>
        <ProjectListPanel />
        {children}
      </PanelArea>
    </>
  );
}
