import ResourceRow from "@/components/ui/ResourceRow";
import styles from "./MemberRow.module.css";

// One person on the team, with how many tasks they have and how many are done.
export default function MemberRow({ member, taskCount, doneCount }) {
  return (
    <ResourceRow
      href={`/team/${member.id}`}
      detail={member.email.address}
      aside={`${taskCount} ${taskCount === 1 ? "task" : "tasks"} · ${doneCount} done`}
    >
      <p className={styles.name}>{member.name}</p>
    </ResourceRow>
  );
}
