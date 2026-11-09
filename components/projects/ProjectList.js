import ResourceList from "@/components/ui/ResourceList";
import ProjectRow from "./ProjectRow";

export default function ProjectList({ projects }) {
  return (
    <ResourceList>
      {projects.map((project) => (
        <li key={project.id}>
          <ProjectRow project={project} />
        </li>
      ))}
    </ResourceList>
  );
}
