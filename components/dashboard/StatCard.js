import styles from "./StatCard.module.css";

// One number on the dashboard, e.g. "In progress: 6".
// `alert` turns it red, for numbers that need attention (overdue).
export default function StatCard({ label, value, alert }) {
  return (
    <div className={alert ? `${styles.card} ${styles.alert}` : styles.card}>
      <p className={styles.label}>{label}</p>
      <p className={styles.value}>{value}</p>
    </div>
  );
}
