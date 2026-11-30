import styles from "./Spinner.module.css";

// A small spinning circle, for things still being saved (or, with
// `label`, anything else still busy, e.g. "Loading").
export default function Spinner({ label = "Saving" }) {
  return <span className={styles.spinner} role="status" aria-label={label} />;
}
