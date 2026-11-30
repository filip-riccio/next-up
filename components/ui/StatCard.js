import styles from "./StatCard.module.css";

// One number in a small card, e.g. "In progress: 6" on the dashboard.
//   alert     turns it red, for numbers that need attention (overdue)
//   note      a small grey line under the number, e.g. a milestone's title
//   children  anything extra at the bottom, e.g. a progress bar
//   compact   a smaller number, for cards that sit above a list
export default function StatCard({
  label,
  value,
  note,
  alert,
  compact,
  children,
}) {
  const classes = [
    styles.card,
    alert && styles.alert,
    compact && styles.compact,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes}>
      <p className={styles.label}>{label}</p>
      <p className={styles.value}>{value}</p>
      {note && <p className={styles.note}>{note}</p>}
      {children}
    </div>
  );
}
