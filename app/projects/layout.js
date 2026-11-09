import SideBar from "@/components/navigation/SideBar";
import Breadcrumb from "@/components/navigation/Breadcrumb";
import Panel from "@/components/panels/Panel";
import ProjectList from "@/components/projects/ProjectList";
import { projects } from "@/data/projects";

export default function ProjectsLayout({ children }) {
  return (
    <>
      <SideBar />
      <Breadcrumb />
      <Panel title="Projects List">
        <ProjectList projects={projects} />
      </Panel>
      {children}
    </>
  );
}
