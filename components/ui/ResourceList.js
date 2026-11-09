import styles from "./ResourceList.module.css";

export default function ResourceList({ children }) {
  return <ul className={styles.list}>{children}</ul>;
}
