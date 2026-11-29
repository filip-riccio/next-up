import Spinner from "@/components/ui/Spinner";
import styles from "./ProjectDetails.module.css";

// `project.pending`: an edit is still being saved, so show a spinner. Its
// slot is always there (empty when not saving), so the title is always the
// same width and never re-wraps when the spinner comes and goes.
export default function ProjectDetails({ project }) {
  return (
    <div className={styles.details}>
      <div className={styles.top}>
        <h2 className={styles.name}>{project.name}</h2>
        <span className={styles.spinnerSlot}>
          {project.pending && <Spinner />}
        </span>
      </div>
      <p className={styles.description}>{project.description}</p>
    </div>
  );
}
