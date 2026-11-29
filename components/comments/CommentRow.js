import ResourceRow from "@/components/ui/ResourceRow";
import styles from "./CommentRow.module.css";

// The API sends the author as `user` and the time as created.human
// ("1 day ago").
// With `href` (your own comment) the row opens its edit panel.
export default function CommentRow({ comment, href }) {
  return (
    <ResourceRow href={href} pending={comment.pending}>
      <p>{comment.content}</p>
      <p className={styles.meta}>
        {comment.user?.name ?? "Someone"} · {comment.created.human}
      </p>
    </ResourceRow>
  );
}
