"use client";

import { usePathname, useRouter } from "next/navigation";
import { panelTransitionTypes } from "@/components/panels/panelMoves";
import Button from "./Button";
import PanelMessage from "./PanelMessage";
import styles from "./ResourceForm.module.css";

// The shell every create/edit form shares: the fields (children), a message
// for problems with the whole form, and Cancel / Save buttons.
// The form itself (e.g. ProjectForm) keeps the field values, works out
// errors and passes onSubmit, submitting and message in.
export default function ResourceForm({
  submitLabel,
  cancelHref,
  onSubmit,
  submitting,
  message,
  children,
}) {
  const router = useRouter();
  // So the form panel slides out when leaving it.
  const transitionTypes = panelTransitionTypes(usePathname(), cancelHref);

  function handleSubmit(event) {
    event.preventDefault();
    if (onSubmit) {
      onSubmit();
    } else {
      // Forms that can't save yet (checklist items until C4) just go back.
      router.push(cancelHref, { transitionTypes });
    }
  }

  return (
    // noValidate: the form shows its own messages, not the browser's popups.
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      {message && <PanelMessage error>{message}</PanelMessage>}
      {children}
      <div className={styles.actions}>
        <Button href={cancelHref} transitionTypes={transitionTypes}>
          Cancel
        </Button>
        <Button type="submit" variant="primary" disabled={submitting}>
          {submitting ? "Saving…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}
