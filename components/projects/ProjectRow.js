import ResourceRow from "@/components/ui/ResourceRow";
import styles from "./ProjectRow.module.css";

export default function ProjectRow({ project }) {
  return (
    <ResourceRow>
      <h3 className={styles.name}>{project.name}</h3>
      <p className={styles.description}>{project.description}</p>
    </ResourceRow>
  );
}
