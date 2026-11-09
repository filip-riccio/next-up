import Link from "next/link";
import styles from "./ResourceRow.module.css";

export default function ResourceRow({ href, children }) {
  if (!href) {
    return <div className={styles.row}>{children}</div>;
  }

  return (
    <Link href={href} className={styles.row}>
      {children}
    </Link>
  );
}
