"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { panelTransitionTypes } from "@/components/panels/panelMoves";
import { getCrumbs } from "./crumbs";
import styles from "./Breadcrumb.module.css";

export default function Breadcrumb() {
  const pathname = usePathname();
  const crumbs = getCrumbs(pathname);

  return (
    <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
      <ol className={styles.list}>
        {crumbs.map((crumb, index) => (
          <li key={crumb.href} className={styles.item}>
            {index === crumbs.length - 1 ? (
              <span aria-current="page">{crumb.label}</span>
            ) : (
              <Link
                href={crumb.href}
                className={styles.link}
                transitionTypes={panelTransitionTypes(pathname, crumb.href)}
              >
                {crumb.label}
              </Link>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
