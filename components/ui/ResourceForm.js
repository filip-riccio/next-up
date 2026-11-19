"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { panelTransitionTypes } from "@/components/panels/panelMoves";
import styles from "./ResourceForm.module.css";

export default function ResourceForm({ submitLabel, cancelHref, children }) {
  const router = useRouter();
  // So the form panel slides out when leaving it.
  const transitionTypes = panelTransitionTypes(usePathname(), cancelHref);

  // Nothing to save to yet, so submitting just goes back like Cancel does.
  function handleSubmit(event) {
    event.preventDefault();
    router.push(cancelHref, { transitionTypes });
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {children}
      <div className={styles.actions}>
        <Link
          href={cancelHref}
          className={styles.button}
          transitionTypes={transitionTypes}
        >
          Cancel
        </Link>
        <button type="submit" className={`${styles.button} ${styles.primary}`}>
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
