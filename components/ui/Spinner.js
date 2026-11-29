import styles from "./Spinner.module.css";

// A small spinning circle, for things still being saved.
export default function Spinner() {
  return <span className={styles.spinner} role="status" aria-label="Saving" />;
}
