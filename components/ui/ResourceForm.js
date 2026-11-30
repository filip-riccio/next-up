"use client";

import { usePathname } from "next/navigation";
import { panelTransitionTypes } from "@/components/panels/panelMoves";
import Button from "./Button";
import PanelMessage from "./PanelMessage";
import LeaveGuard from "./LeaveGuard";
import styles from "./ResourceForm.module.css";

// The shell every create/edit form shares: the fields (children), a message
// for problems with the whole form, and Cancel / Save buttons.
// The form itself (e.g. ProjectForm) keeps the field values, works out
// errors and passes onSubmit, submitting and message in. `changed` says the
// fields differ from how they started, so leaving asks first (LeaveGuard).
export default function ResourceForm({
  submitLabel,
  cancelHref,
  onSubmit,
  submitting,
  message,
  changed = false,
  children,
}) {
  // So the form panel slides out when leaving it.
  const transitionTypes = panelTransitionTypes(usePathname(), cancelHref);

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit();
  }

  return (
    // noValidate: the form shows its own messages, not the browser's popups.
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <LeaveGuard active={changed && !submitting} />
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
