import ResourceRow from "@/components/ui/ResourceRow";
import styles from "./CommentRow.module.css";

// The API sends the author as `user` and the time as created.human
// ("1 day ago").
export default function CommentRow({ comment }) {
  return (
    <ResourceRow pending={comment.pending}>
      <p>{comment.content}</p>
      <p className={styles.meta}>
        {comment.user?.name ?? "Someone"} · {comment.created.human}
      </p>
    </ResourceRow>
  );
}
