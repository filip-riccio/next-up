import ResourceList from "@/components/ui/ResourceList";
import ProjectCard from "./ProjectCard";

export default function ProjectList({ projects }) {
  return (
    <ResourceList>
      {projects.map((project) => (
        <li key={project.id}>
          <ProjectCard project={project} />
        </li>
      ))}
    </ResourceList>
  );
}
