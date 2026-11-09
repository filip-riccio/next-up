import { notFound } from "next/navigation";
import Panel from "@/components/panels/Panel";
import ProjectDetails from "@/components/projects/ProjectDetails";
import TaskList from "@/components/tasks/TaskList";
import { projects } from "@/data/projects";
import { tasks } from "@/data/tasks";

export default async function ProjectLayout({ params, children }) {
  const { projectId } = await params;
  const project = projects.find((project) => project.id === projectId);

  if (!project) {
    notFound();
  }

  const projectTasks = tasks.filter((task) => task.projectId === project.id);

  return (
    <>
      <Panel
        title="Project Details"
        header={<ProjectDetails project={project} />}
      >
        <TaskList tasks={projectTasks} />
      </Panel>
      {children}
    </>
  );
}
