import Link from "next/link";
import styles from "./SideBar.module.css";
import UserCard from "./UserCard";

const links = [{ label: "Dashboard", link: "/dashboard" }];

export default function SideBar() {
  return (
    <div className={styles.sidebar}>
      <div>logo</div>
      <nav className={styles.navigation}>
        {links.map((item) => (
          <Link
            key={item.link}
            href={item.link}
            className={styles.navigationLink}
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <UserCard className={styles.userStuff} />
    </div>
  );
}
