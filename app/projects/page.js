import Panel from "@/components/panels/Panel";
import TestPanel from "@/components/TestPanel";
import ProjectList from "@/components/projects/ProjectList";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <>
      <Panel title="Projects List">
        <ProjectList projects={projects} />
      </Panel>
      <Panel title="Project Details">
        <p className="panel-message">Pick a project to see its details.</p>
      </Panel>
    </>
  );
}
