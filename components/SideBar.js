import styles from "./SideBar.module.css";

export default function SideBar() {
  return (
    <div className={styles.sidebar}>
      <div>logo</div>
      <nav>SideBar</nav>
      <div>user stuff</div>
    </div>
  );
}
