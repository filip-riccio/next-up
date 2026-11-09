"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import styles from "./ResourceForm.module.css";

export default function ResourceForm({ submitLabel, cancelHref, children }) {
  const router = useRouter();

  // Nothing to save to yet, so submitting just goes back like Cancel does.
  function handleSubmit(event) {
    event.preventDefault();
    router.push(cancelHref);
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      {children}
      <div className={styles.actions}>
        <Link href={cancelHref} className={styles.button}>
          Cancel
        </Link>
        <button type="submit" className={`${styles.button} ${styles.primary}`}>
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
