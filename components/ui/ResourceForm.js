"use client";

import { usePathname, useRouter } from "next/navigation";
import { panelTransitionTypes } from "@/components/panels/panelMoves";
import Button from "./Button";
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
        <Button href={cancelHref} transitionTypes={transitionTypes}>
          Cancel
        </Button>
        <Button type="submit" variant="primary">
          {submitLabel}
        </Button>
      </div>
    </form>
  );
}
