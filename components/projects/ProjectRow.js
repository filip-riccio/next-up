import ResourceRow from "@/components/ui/ResourceRow";
import styles from "./ProjectRow.module.css";

export default function ProjectRow({ project }) {
  return (
    <ResourceRow
      href={`/projects/${project.id}`}
      pending={project.pending}
      detail={project.description}
    >
      <h3 className={styles.name}>{project.name}</h3>
    </ResourceRow>
  );
}
