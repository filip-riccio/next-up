import ResourceRow from "@/components/ui/ResourceRow";
import styles from "./MemberRow.module.css";

// One person on the team, with how many tasks they have and how many are done.
export default function MemberRow({ member, taskCount, doneCount }) {
  return (
    <ResourceRow href={`/team/${member.id}`}>
      <div className={styles.row}>
        <div className={styles.who}>
          <p className={styles.name}>{member.name}</p>
          <p className={styles.email}>{member.email.address}</p>
        </div>
        <span className={styles.counts}>
          {taskCount} {taskCount === 1 ? "task" : "tasks"} · {doneCount} done
        </span>
      </div>
    </ResourceRow>
  );
}
