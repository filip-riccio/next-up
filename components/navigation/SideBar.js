"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./SideBar.module.css";
import UserCard from "../ui/UserCard";

const links = [
  { label: "Dashboard", link: "/dashboard" },
  { label: "Projects", link: "/projects" },
  { label: "Tasks", link: "/tasks" },
  { label: "Team", link: "/team" },
];

export default function SideBar() {
  const pathname = usePathname();

  return (
    <div className={styles.sidebar}>
      <div className={styles.logo}>Next Up</div>
      <nav className={styles.navigation}>
        {links.map((item) => (
          <Link
            key={item.link}
            href={item.link}
            className={styles.navigationLink}
            aria-current={
              pathname === item.link || pathname.startsWith(`${item.link}/`)
                ? "page"
                : undefined
            }
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <UserCard className={styles.userStuff} />
    </div>
  );
}
