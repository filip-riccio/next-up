import Link from "next/link";
import Spinner from "./Spinner";
import styles from "./ResourceRow.module.css";

// One row in a list. With href it's a link. With `pending` (a save the
// queue worker hasn't finished) it's dimmed, has a spinner, and isn't a
// link yet: a new record has no id until the real one comes back.
// The spinner floats over the row instead of taking up space, so the row's
// text wraps exactly the same with or without it.
export default function ResourceRow({ href, pending, children }) {
  if (pending) {
    return (
      <div className={`${styles.row} ${styles.pending}`} aria-busy="true">
        <div className={styles.pendingContent}>{children}</div>
        <Spinner />
      </div>
    );
  }

  if (!href) {
    return <div className={styles.row}>{children}</div>;
  }

  return (
    <Link href={href} className={styles.row}>
      {children}
    </Link>
  );
}
