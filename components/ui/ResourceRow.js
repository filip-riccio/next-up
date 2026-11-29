import Link from "next/link";
import Spinner from "./Spinner";
import styles from "./ResourceRow.module.css";

// One row in a list, laid out the same way everywhere:
//
//   children   the main part, e.g. the task's name
//   detail     a small grey line under it, e.g. the project's description
//   aside      a right-hand column, e.g. due date and status, stacked and
//              right-aligned so the edges line up from row to row
//
// With `href` the row is a link. With `pending` (a save the queue worker
// hasn't finished) it's dimmed, has a spinner, and isn't a link yet: a new
// record has no id until the real one comes back. The spinner floats over
// the row instead of taking up space, so the row looks the same underneath.
export default function ResourceRow({
  href,
  pending,
  detail,
  aside,
  children,
}) {
  const content = (
    <div className={styles.layout}>
      <div className={styles.main}>
        {children}
        {detail && <p className={styles.detail}>{detail}</p>}
      </div>
      {aside && <div className={styles.aside}>{aside}</div>}
    </div>
  );

  if (pending) {
    return (
      <div className={`${styles.row} ${styles.pending}`} aria-busy="true">
        <div className={styles.pendingContent}>{content}</div>
        <Spinner />
      </div>
    );
  }

  if (!href) {
    return <div className={styles.row}>{content}</div>;
  }

  return (
    <Link href={href} className={styles.row}>
      {content}
    </Link>
  );
}
