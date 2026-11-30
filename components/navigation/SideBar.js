"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./SideBar.module.css";
import UserCard from "./UserCard";

const links = [
  { label: "Dashboard", link: "/dashboard" },
  { label: "Projects", link: "/projects" },
  { label: "Tasks", link: "/tasks" },
  { label: "Team", link: "/team" },
];

// Desktop: a normal sidebar column.
// Phones: hidden off the left edge, and a menu button in the top bar slides
// it in over the page. Tapping a link, the dimmed backdrop or Escape closes it.
export default function SideBar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // While the menu is open: Escape closes it, and the page underneath can't
  // scroll. Both are undone when it closes.
  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event) {
      if (event.key === "Escape") setOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    document.documentElement.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        className={`${styles.menuButton} md:hidden`}
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="sidebar"
        onClick={() => setOpen(true)}
      >
        ☰
      </button>

      {open && (
        <div
          className={`${styles.backdrop} md:hidden`}
          onClick={() => setOpen(false)}
        />
      )}

      <div
        id="sidebar"
        className={[
          styles.sidebar,
          // Phones: fixed to the left edge, sliding in and out. Hidden when
          // closed so Tab skips it (visibility waits for the slide to finish).
          "fixed inset-y-0 left-0 z-20 w-64 transition-[translate,visibility] duration-300 motion-reduce:transition-none",
          open ? "translate-x-0" : "-translate-x-full invisible",
          // Desktop: back in the grid as a normal column, always shown.
          "md:static md:w-auto md:translate-x-0 md:visible",
        ].join(" ")}
      >
        <div className={styles.logo}>
          {/* Decorative: the name is right beside it. */}
          <Image src="/logo.svg" alt="" width={24} height={24} />
          Next Up
        </div>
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
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <UserCard className={styles.userStuff} />
      </div>
    </>
  );
}
