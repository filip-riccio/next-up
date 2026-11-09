import styles from "./TaskDetails.module.css";

export default function TaskDetails({ task }) {
  return (
    <div className={styles.details}>
      <h2 className={styles.name}>{task.name}</h2>
    </div>
  );
}
