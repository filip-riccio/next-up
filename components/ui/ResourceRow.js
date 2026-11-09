import styles from "./ResourceRow.module.css";

export default function ResourceRow({ children }) {
  return <div className={styles.row}>{children}</div>;
}
