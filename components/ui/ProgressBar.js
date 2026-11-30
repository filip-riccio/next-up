import styles from "./ProgressBar.module.css";

// A thin green bar filled to `percent`. `label` is read out by screen
// readers, e.g. "Tasks done".
export default function ProgressBar({ percent, label }) {
  return (
    <div
      className={styles.track}
      role="progressbar"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={label}
    >
      {/* The width is the only thing that changes from bar to bar. */}
      <div className={styles.fill} style={{ width: `${percent}%` }} />
    </div>
  );
}
