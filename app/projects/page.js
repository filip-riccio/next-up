import Panel from "@/components/panels/Panel";
import TestPanel from "@/components/TestPanel";
import ProjectList from "@/components/projects/ProjectList";
import ProjectDetails from "@/components/projects/ProjectDetails";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <>
      <Panel title="Projects List">
        <ProjectList projects={projects} />
      </Panel>
      <Panel title="Project Details">
        <ProjectDetails project={projects[0]} />
      </Panel>
    </>
  );
}
