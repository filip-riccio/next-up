"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { panelTransitionTypes } from "@/components/panels/panelMoves";
import { getCrumbs } from "./crumbs";
import Button from "@/components/ui/Button";
import styles from "./Breadcrumb.module.css";

export default function Breadcrumb() {
  const pathname = usePathname();
  const crumbs = getCrumbs(pathname);
  // Back goes up one level (the crumb before this one), not back in the
  // browser's history, so it always closes the last panel. None at the top.
  const parent = crumbs.at(-2);

  return (
    <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
      {parent && (
        <Button
          href={parent.href}
          className={styles.back}
          transitionTypes={panelTransitionTypes(pathname, parent.href)}
        >
          ‹ Back
        </Button>
      )}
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
