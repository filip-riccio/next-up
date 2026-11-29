import styles from "./StatusBadge.module.css";

// The API's task statuses, as words people read.
const labels = {
  todo: "To do",
  in_progress: "In progress",
  done: "Done",
};

export default function StatusBadge({ status }) {
  return (
    <span className={`${styles.badge} ${styles[status] ?? ""}`}>
      {labels[status] ?? status}
    </span>
  );
}
