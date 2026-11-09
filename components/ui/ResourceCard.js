import styles from "./ResourceCard.module.css";

export default function ResourceCard({ children }) {
  return <div className={styles.card}>{children}</div>;
}
