import ResourceList from "@/components/ui/ResourceList";
import ProjectRow from "./ProjectRow";

export default function ProjectList({ projects, empty = "No projects yet." }) {
  return (
    <ResourceList empty={empty}>
      {projects.map((project) => (
        <li key={project.id}>
          <ProjectRow project={project} />
        </li>
      ))}
    </ResourceList>
  );
}
