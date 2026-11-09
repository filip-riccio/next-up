import styles from "./FormField.module.css";

// Wrapping the input in the <label> links them without needing an id.
export default function FormField({ label, children }) {
  return (
    <label className={styles.field}>
      <span className={styles.label}>{label}</span>
      {children}
    </label>
  );
}
