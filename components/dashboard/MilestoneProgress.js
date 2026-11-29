import styles from "./MilestoneProgress.module.css";

// One project's milestones as a bar: "2 of 5 done".
export default function MilestoneProgress({ projectName, done, total }) {
  const percent = total === 0 ? 0 : Math.round((done / total) * 100);

  return (
    <div className={styles.row}>
      <div className={styles.top}>
        <p className={styles.name}>{projectName}</p>
        <span className={styles.count}>
          {done} of {total} done
        </span>
      </div>
      <div
        className={styles.track}
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${projectName} milestones`}
      >
        {/* The width is the only thing that changes per project. */}
        <div className={styles.fill} style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
