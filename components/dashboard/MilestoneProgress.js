import ProgressBar from "@/components/ui/ProgressBar";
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
      <ProgressBar percent={percent} label={`${projectName} milestones`} />
    </div>
  );
}
