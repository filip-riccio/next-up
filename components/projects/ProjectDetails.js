import Spinner from "@/components/ui/Spinner";
import styles from "./ProjectDetails.module.css";

// `project.pending`: an edit is still being saved, so show a spinner.
export default function ProjectDetails({ project }) {
  return (
    <div className={styles.details}>
      <div className={styles.top}>
        <h2 className={styles.name}>{project.name}</h2>
        {project.pending && <Spinner />}
      </div>
      <p className={styles.description}>{project.description}</p>
    </div>
  );
}
