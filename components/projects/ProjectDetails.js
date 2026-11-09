import styles from "./ProjectDetails.module.css";

export default function ProjectDetails({ project }) {
  return (
    <div className={styles.details}>
      <h2 className={styles.name}>{project.name}</h2>
      <p className={styles.description}>{project.description}</p>
    </div>
  );
}
