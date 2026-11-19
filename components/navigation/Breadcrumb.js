"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getCrumbs } from "./crumbs";
import styles from "./Breadcrumb.module.css";

export default function Breadcrumb() {
  const crumbs = getCrumbs(usePathname());

  return (
    <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
      <ol className={styles.list}>
        {crumbs.map((crumb, index) => (
          <li key={crumb.href} className={styles.item}>
            {index === crumbs.length - 1 ? (
              <span aria-current="page">{crumb.label}</span>
            ) : (
              <Link href={crumb.href} className={styles.link}>
                {crumb.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
