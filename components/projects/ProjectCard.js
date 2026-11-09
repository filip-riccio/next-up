import ResourceCard from "@/components/ui/ResourceCard";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project }) {
  return (
    <ResourceCard>
      <h3 className={styles.name}>{project.name}</h3>
      <p className={styles.description}>{project.description}</p>
    </ResourceCard>
  );
}
