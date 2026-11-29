import styles from "./FormField.module.css";

// Wrapping the input in the <label> links them without needing an id.
// `error` shows under the input. The error is inside the label too, so
// screen readers read it out with the field. The input itself should set
// aria-invalid when there's an error, which turns its border red.
export default function FormField({ label, error, children }) {
  return (
    <label className={styles.field}>
      <span className={styles.label}>{label}</span>
      {children}
      {error && <span className={styles.error}>{error}</span>}
    </label>
  );
}
